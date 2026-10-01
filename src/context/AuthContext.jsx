import { createContext, useState, useEffect } from "react";
import { toast } from "react-toastify";
import {
  hashPassword,
  stripSensitiveUserFields,
  verifyPassword,
  withPasswordHash,
  migrateRegisteredUsers,
  isValidEmail,
  isValidPassword,
} from "../utils/authStorage";
import { touchLastLogin } from "../utils/profileHelpers";

const AuthContext = createContext(null);

export { AuthContext };

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      await migrateRegisteredUsers();
      
      // Seed default demo user if empty
      const existing = localStorage.getItem("registered_users");
      let usersList = [];
      try {
        usersList = existing ? JSON.parse(existing) : [];
      } catch {
        usersList = [];
      }

      if (!usersList.some((u) => u.email.toLowerCase() === "alex@veloura.io")) {
        const demoUser = await withPasswordHash(
          {
            name: "Alex Perera",
            email: "alex@veloura.io",
            phone: "+94 77 123 4567",
            address: "Colombo 07, Sri Lanka",
            bio: "Passionate event organizer, tech enthusiast, and live music lover.",
            role: "Event Curator",
            company: "Veloura Events",
            city: "Colombo",
            country: "Sri Lanka",
            state: "Western Province",
            linkedin: "https://linkedin.com",
            github: "https://github.com",
            instagram: "https://instagram.com",
            portfolio: "",
            avatarUrl: "",
            specialization: "Concerts & Festival Production",
            joinedDate: "January 2024",
            avatarColor: "linear-gradient(135deg, #a855f7 0%, #ec4899 100%)",
          },
          "password123"
        );
        usersList.push(demoUser);
        localStorage.setItem("registered_users", JSON.stringify(usersList));
      }

      const savedUser = localStorage.getItem("logged_in_user");
      if (savedUser && !cancelled) {
        try {
          setUser(JSON.parse(savedUser));
        } catch (err) {
          console.error("Error parsing logged_in_user", err);
          localStorage.removeItem("logged_in_user");
        }
      }
      if (!cancelled) setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const getRegisteredUsers = () => {
    const users = localStorage.getItem("registered_users");
    if (users) {
      try {
        return JSON.parse(users);
      } catch {
        return [];
      }
    }
    return [];
  };

  const persistSession = (matchedUser) => {
    const sessionUser = stripSensitiveUserFields(matchedUser);
    setUser(sessionUser);
    localStorage.setItem("logged_in_user", JSON.stringify(sessionUser));
    return sessionUser;
  };

  const login = async (email, password) => {
    if (!isValidEmail(email)) {
      toast.error("Please enter a valid email address.", { theme: "colored" });
      return false;
    }
    if (!isValidPassword(password)) {
      toast.error("Password must be at least 4 characters.", { theme: "colored" });
      return false;
    }

    const registered = getRegisteredUsers();
    const userFound = registered.find(
      (u) => u.email.toLowerCase() === email.toLowerCase(),
    );

    if (!userFound || !(await verifyPassword(userFound, password))) {
      toast.error("Invalid Email or Password. Please try again.", {
        theme: "colored",
      });
      return false;
    }

    if (userFound.password && !userFound.passwordHash) {
      const passwordHash = await hashPassword(password);
      const { password: _p, ...rest } = userFound;
      const upgraded = { ...rest, passwordHash };
      const updatedList = registered.map((u) =>
        u.email.toLowerCase() === email.toLowerCase() ? upgraded : u,
      );
      localStorage.setItem("registered_users", JSON.stringify(updatedList));
      touchLastLogin();
      const sessionUser = persistSession(upgraded);
      toast.success(`Welcome back, ${sessionUser.name}! 👋`, {
        icon: "✨",
        theme: "colored",
      });
      return true;
    }

    touchLastLogin();
    const sessionUser = persistSession(userFound);
    toast.success(`Welcome back, ${sessionUser.name}! 👋`, {
      icon: "✨",
      theme: "colored",
    });
    return true;
  };

  const register = async (name, email, password) => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      toast.warning("Please fill in all the required fields.", {
        theme: "colored",
      });
      return false;
    }
    if (!isValidEmail(email)) {
      toast.error("Please enter a valid email address.", { theme: "colored" });
      return false;
    }
    if (!isValidPassword(password)) {
      toast.error("Password must be at least 4 characters.", { theme: "colored" });
      return false;
    }

    if (email.toLowerCase() === "hadiyakishor01@gmail.com") {
      toast.error(
        "This email is already associated with an administrator account.",
        { theme: "colored" },
      );
      return false;
    }

    const registered = getRegisteredUsers();
    const emailExists = registered.some(
      (u) => u.email.toLowerCase() === email.toLowerCase(),
    );

    if (emailExists) {
      toast.error("A user with this email address already exists.", {
        theme: "colored",
      });
      return false;
    }

    const gradients = [
      "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      "linear-gradient(135deg, #5ee7df 0%, #b490ca 100%)",
      "linear-gradient(135deg, #c3cfe2 0%, #c3cfe2 100%)",
      "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
      "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    ];
    const randomGradient =
      gradients[Math.floor(Math.random() * gradients.length)];

    const newUser = await withPasswordHash(
      {
        name: name.trim(),
        email: email.trim(),
        phone: "+91 98765 43210",
        address: "Ahmedabad, Gujarat, India",
        bio: "Passionate event professional dedicated to creating unforgettable experiences.",
        role: "Event Management Specialist",
        company: "Veloura Event Management",
        experience: "2+ Years",
        country: "India",
        state: "Gujarat",
        city: "Ahmedabad",
        linkedin: "",
        github: "",
        instagram: "",
        portfolio: "",
        avatarUrl: "",
        specialization: "Luxury Events & Wedding Planning",
        joinedDate: new Date().toLocaleDateString("en-US", {
          month: "long",
          year: "numeric",
        }),
        avatarColor: randomGradient,
      },
      password,
    );

    registered.push(newUser);
    localStorage.setItem("registered_users", JSON.stringify(registered));

    toast.success("Registration Successful! Redirecting to Login...", {
      icon: "🎉",
      theme: "colored",
    });
    return true;
  };

  const logout = () => {
    localStorage.removeItem("logged_in_user");
    setUser(null);
    toast.info("Logged out successfully. See you soon! 👋", {
      theme: "colored",
    });
  };

  const updateProfile = (updatedFields) => {
    if (!user) return false;

    const { password, passwordHash, ...safeFields } = updatedFields;
    const updatedUser = {
      ...user,
      ...safeFields,
    };

    setUser(updatedUser);
    localStorage.setItem("logged_in_user", JSON.stringify(updatedUser));

    const registered = getRegisteredUsers();
    const updatedList = registered.map((u) => {
      if (u.email.toLowerCase() === user.email.toLowerCase()) {
        return { ...u, ...safeFields };
      }
      return u;
    });
    localStorage.setItem("registered_users", JSON.stringify(updatedList));

    if (toast.isActive("profile-update-toast")) {
      toast.update("profile-update-toast", {
        render: "Profile updated successfully.",
        type: "success",
        autoClose: 3000
      });
    } else {
      toast.success("Profile updated successfully.", {
        toastId: "profile-update-toast",
        theme: "colored",
      });
    }
    return true;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        updateProfile,
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
}
