import { isValidEmail } from "./authStorage";

export const BIO_MAX_LENGTH = 500;

const PHONE_RE = /^[+]?[\d\s()-]{10,18}$/;

export function getProfileStats(userEmail) {
  if (!userEmail) {
    return { eventsBooked: 0, favorites: 0, reviews: 0, totalSpent: 0 };
  }
  try {
    const bookings = JSON.parse(localStorage.getItem("event_bookings") || "[]");
    const userBookings = bookings.filter(
      (b) => b.userEmail === userEmail && b.status === "Confirmed",
    );
    const favorites = JSON.parse(localStorage.getItem("event_favorites") || "[]");
    const reviews = JSON.parse(localStorage.getItem("event_reviews") || "[]");
    const userReviews = reviews.filter((r) => r.userEmail === userEmail);
    const totalSpent = userBookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0);
    const ticketCount = userBookings.reduce((sum, b) => sum + (b.quantity || 0), 0);

    return {
      eventsBooked: ticketCount,
      favorites: favorites.length,
      reviews: userReviews.length,
      totalSpent,
    };
  } catch {
    return { eventsBooked: 0, favorites: 0, reviews: 0, totalSpent: 0 };
  }
}

export function calculateProfileCompletion(user) {
  if (!user) return { percent: 0, missing: [] };

  const checks = [
    { key: "name", label: "Full Name", done: Boolean(user.name?.trim()) },
    { key: "phone", label: "Mobile Number", done: Boolean(user.phone?.trim()) },
    { key: "role", label: "Designation", done: Boolean(user.role?.trim()) },
    { key: "company", label: "Company Name", done: Boolean(user.company?.trim()) },
    { key: "experience", label: "Experience Level", done: Boolean(user.experience?.trim()) },
    { key: "bio", label: "About Me", done: Boolean(user.bio?.trim()) },
    { key: "city", label: "City", done: Boolean(user.city?.trim()) },
    { key: "avatarUrl", label: "Profile Picture", done: Boolean(user.avatarUrl) },
    {
      key: "social",
      label: "Social Links",
      done: Boolean(
        user.linkedin?.trim() ||
          user.github?.trim() ||
          user.instagram?.trim() ||
          user.portfolio?.trim(),
      ),
    },
  ];

  const doneCount = checks.filter((c) => c.done).length;
  const percent = Math.round((doneCount / checks.length) * 100);
  const missing = checks.filter((c) => !c.done).map((c) => c.label);

  return { percent, missing };
}

export function buildProfileFromUser(user) {
  if (!user) return null;
  return {
    name: user.name || "",
    phone: user.phone || "",
    role: user.role || "",
    company: user.company || "",
    experience: user.experience || "",
    country: user.country || "India",
    state: user.state || "",
    city: user.city || "",
    address: user.address || "",
    bio: user.bio || "",
    avatarColor: user.avatarColor || "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
    avatarUrl: user.avatarUrl || "",
    linkedin: user.linkedin || "",
    github: user.github || "",
    instagram: user.instagram || "",
    portfolio: user.portfolio || "",
  };
}

const URL_RE = /^https?:\/\/.+/i;

export function validateProfileField(name, value, _formData = {}) {
  const v = typeof value === "string" ? value.trim() : value;

  switch (name) {
    case "name":
      if (!v) return "Full name is required.";
      if (v.length < 2) return "Name must be at least 2 characters.";
      return null;
    case "phone":
      if (!v) return "Mobile number is required.";
      if (!PHONE_RE.test(v)) return "Enter a valid phone number.";
      return null;
    case "role":
      if (!v) return "Designation is required.";
      return null;
    case "bio":
      if (!v) return "About me is required.";
      if (v.length > BIO_MAX_LENGTH) return `Maximum ${BIO_MAX_LENGTH} characters.`;
      return null;
    case "linkedin":
    case "github":
    case "instagram":
    case "portfolio":
      if (v && !URL_RE.test(v)) return "Enter a valid URL (https://…)";
      return null;
    case "email":
      return null;
    default:
      return null;
  }
}

export function validateProfileForm(data) {
  const fields = ["name", "phone", "role", "bio", "linkedin", "github", "instagram", "portfolio"];
  const errors = {};
  fields.forEach((field) => {
    const err = validateProfileField(field, data[field], data);
    if (err) errors[field] = err;
  });
  return errors;
}

export function getInitials(name) {
  if (!name) return "U";
  return name
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function formatLastLogin() {
  const raw = localStorage.getItem("last_login_at");
  if (!raw) return "Just now";
  try {
    return new Date(raw).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  } catch {
    return "Recently";
  }
}

export function touchLastLogin() {
  localStorage.setItem("last_login_at", new Date().toISOString());
}
