import { useState, useEffect, useCallback, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import useAuth from "../../context/useAuth";
import {
  buildProfileFromUser,
  calculateProfileCompletion,
  getProfileStats,
  validateProfileForm,
} from "../../utils/profileHelpers";
import { hashPassword, verifyPassword } from "../../utils/authStorage";
import ProfilePageSkeleton from "./ProfilePageSkeleton";
import ProfileSidebarCard from "./ProfileSidebarCard";
import ProfileEditor from "./ProfileEditor";
import {
  validateProfileField,
} from "../../utils/profileHelpers";
import "../../styles/profile-premium.css";

const EMPTY_FORM = {
  name: "",
  phone: "",
  role: "",
  company: "",
  experience: "",
  country: "India",
  state: "",
  city: "",
  address: "",
  bio: "",
  avatarColor: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
  avatarUrl: "",
  linkedin: "",
  github: "",
  instagram: "",
  portfolio: "",
};

export default function ProfileContent() {
  const { user, loading, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const [isEditing] = useState(true);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
  });

  const hydrateForm = useCallback(() => {
    if (user) {
      setFormData(buildProfileFromUser(user) || EMPTY_FORM);
      setErrors({});
      setTouched({});
    }
  }, [user]);

  useEffect(() => {
    hydrateForm();
  }, [hydrateForm]);

  const stats = useMemo(
    () => getProfileStats(user?.email),
    [user?.email, formData],
  );

  const completion = useMemo(
    () => calculateProfileCompletion({ ...user, ...formData }),
    [user, formData],
  );

  const runFieldValidation = (name, value, data = formData) => {
    const err = validateProfileField(name, value, data);
    setErrors((prev) => {
      const next = { ...prev };
      if (err) next[name] = err;
      else delete next[name];
      return next;
    });
    return err;
  };

  const getFieldStatus = (name) => {
    if (!touched[name]) return "idle";
    if (errors[name]) return "error";
    const val = formData[name];
    if (String(val ?? "").trim()) return "valid";
    const required = ["name", "phone", "role", "bio"].includes(name);
    return required ? "error" : "idle";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const next = { ...prev, [name]: value };
      if (touched[name]) {
        runFieldValidation(name, value, next);
      }
      return next;
    });
  };

  const handleFieldBlur = (e) => {
    const { name, value } = e.target;
    if (!name || name === "email") return;
    setTouched((prev) => ({ ...prev, [name]: true }));
    runFieldValidation(name, value);
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast.warning("Image must be under 2MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setFormData((prev) => ({ ...prev, avatarUrl: reader.result }));
    };
    reader.onerror = () => toast.error("Failed to read image.");
    reader.readAsDataURL(file);
  };

  const handleAvatarColorChange = (gradient) => {
    setFormData((prev) => ({ ...prev, avatarColor: gradient, avatarUrl: "" }));
  };

  const handleSave = async () => {
    const validationErrors = validateProfileForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setTouched((prev) => {
        const all = { ...prev };
        Object.keys(validationErrors).forEach((k) => {
          all[k] = true;
        });
        return all;
      });
      toast.error("Please fix the highlighted fields.");
      return;
    }

    setIsSaving(true);
    try {
      const fullAddress = [formData.address, formData.city, formData.state, formData.country]
        .filter(Boolean)
        .join(", ");

      const payload = {
        ...formData,
        address: formData.address || fullAddress,
      };

      updateProfile(payload);
    } catch (err) {
      console.error(err);
      toast.error("Could not save profile. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handlePasswordFormChange = (e) => {
    setPasswordForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePasswordChange = async () => {
    if (!passwordForm.currentPassword || !passwordForm.newPassword) {
      toast.warning("Enter current and new password.");
      return;
    }
    if (passwordForm.newPassword.length < 4) {
      toast.warning("New password must be at least 4 characters.");
      return;
    }

    try {
      const users = JSON.parse(localStorage.getItem("registered_users") || "[]");
      const idx = users.findIndex(
        (u) => u.email?.toLowerCase() === user?.email?.toLowerCase(),
      );
      if (idx === -1) {
        toast.error("Password change is only available for registered accounts.");
        return;
      }
      const stored = users[idx];
      const valid = await verifyPassword(stored, passwordForm.currentPassword);
      if (!valid) {
        toast.error("Current password is incorrect.");
        return;
      }
      const passwordHash = await hashPassword(passwordForm.newPassword);
      users[idx] = { ...stored, passwordHash };
      delete users[idx].password;
      localStorage.setItem("registered_users", JSON.stringify(users));
      setPasswordForm({ currentPassword: "", newPassword: "" });
      toast.success("Password updated successfully.");
    } catch {
      toast.error("Failed to update password.");
    }
  };

  if (loading) {
    return <ProfilePageSkeleton />;
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#050816] text-slate-200 flex items-center justify-center pt-24 pb-12 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full rounded-3xl border border-amber-500/20 bg-[#101A2F]/90 p-8 text-center space-y-6"
        >
          <h2 className="text-2xl font-bold text-white">Sign in required</h2>
          <p className="text-sm text-slate-400">Access your premium profile dashboard after logging in.</p>
          <div className="flex gap-3">
            <Link
              to="/Login"
              className="flex-1 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white text-sm font-bold"
            >
              Sign In
            </Link>
            <Link
              to="/Register"
              className="flex-1 py-3 rounded-xl border border-slate-700 text-slate-300 text-sm font-semibold"
            >
              Register
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="profile-premium-root profile-premium-bg min-h-screen text-slate-100 pt-24 sm:pt-28 pb-28 sm:pb-24 overflow-x-hidden max-w-[100vw] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-wrap items-center justify-between gap-3"
        >
          <button
            type="button"
            onClick={() => navigate("/Dashboard")}
            className="text-xs font-bold text-slate-500 hover:text-amber-400 uppercase tracking-widest transition-colors"
          >
            ← Back to Dashboard
          </button>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 xl:gap-12 items-start">
          <ProfileSidebarCard
            user={user}
            stats={stats}
            completion={completion}
            formData={formData}
            onAvatarUpload={handleAvatarUpload}
            onAvatarColorChange={handleAvatarColorChange}
            isEditing={isEditing}
          />
          <ProfileEditor
            user={user}
            formData={formData}
            errors={errors}
            getFieldStatus={getFieldStatus}
            onChange={handleChange}
            onFieldBlur={handleFieldBlur}
            onSave={handleSave}
            onCancel={hydrateForm}
            isSaving={isSaving}
            passwordForm={passwordForm}
            onPasswordFormChange={handlePasswordFormChange}
            onPasswordChange={handlePasswordChange}
          />
        </div>
      </div>
    </div>
  );
}
