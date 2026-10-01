import { motion } from "framer-motion";
import {
  BadgeCheck,
  Calendar,
  Heart,
  IndianRupee,
  MessageSquare,
  Ticket,
  Upload,
} from "lucide-react";
import { getInitials } from "../../utils/profileHelpers";

const AVATAR_PRESETS = [
  "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
  "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
  "linear-gradient(135deg, #10b981 0%, #059669 100%)",
  "linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)",
  "linear-gradient(135deg, #ec4899 0%, #d946ef 100%)",
];

export default function ProfileSidebarCard({
  user,
  stats,
  completion,
  formData,
  onAvatarUpload,
  onAvatarColorChange,
  isEditing,
}) {
  const displayName = formData?.name || user?.name || "Member";
  const displayRole = formData?.role || user?.role || "Event Enthusiast";
  const avatarBg =
    formData?.avatarUrl
      ? undefined
      : formData?.avatarColor || user?.avatarColor || AVATAR_PRESETS[0];

  const statItems = [
    { label: "Events Booked", value: stats.eventsBooked, icon: Ticket },
    { label: "Favorite Events", value: stats.favorites, icon: Heart },
    { label: "Reviews Given", value: stats.reviews, icon: MessageSquare },
    {
      label: "Total Spending",
      value: `₹${stats.totalSpent.toLocaleString("en-IN")}`,
      icon: IndianRupee,
    },
  ];

  return (
    <motion.aside
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="xl:col-span-4 space-y-6"
    >
      <div className="relative overflow-hidden rounded-[28px] border border-amber-500/20 bg-gradient-to-b from-[#101A2F]/95 to-[#050816]/95 backdrop-blur-2xl shadow-[0_0_60px_rgba(245,158,11,0.08)]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.12),transparent_55%)] pointer-events-none" />
        <div className="absolute -top-20 -right-20 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative p-6 sm:p-8 text-center space-y-6">
          {/* Avatar */}
          <div className="relative mx-auto w-36 h-36">
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="w-full h-full rounded-full p-[3px] bg-gradient-to-tr from-amber-400 via-orange-500 to-rose-500 shadow-[0_0_40px_rgba(245,158,11,0.35)]"
            >
              <div
                className="w-full h-full rounded-full overflow-hidden flex items-center justify-center text-4xl font-black text-white border-4 border-[#050816]"
                style={!formData?.avatarUrl ? { background: avatarBg } : undefined}
              >
                {formData?.avatarUrl ? (
                  <img
                    src={formData.avatarUrl}
                    alt={displayName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  getInitials(displayName)
                )}
              </div>
            </motion.div>
            {isEditing && (
              <label className="absolute bottom-0 right-0 w-10 h-10 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 flex items-center justify-center cursor-pointer border-2 border-[#050816] shadow-lg hover:scale-105 transition-transform">
                <Upload size={16} className="text-white" />
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={onAvatarUpload}
                />
              </label>
            )}
            <span className="absolute bottom-2 left-2 w-4 h-4 bg-emerald-500 rounded-full border-2 border-[#050816]" title="Verified" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {displayName}
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-amber-500/15 text-amber-400 border border-amber-500/25">
                {displayRole}
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <BadgeCheck size={12} /> Verified
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-slate-500 text-xs font-semibold">
            <Calendar size={14} className="text-amber-500" />
            Member since {user?.joinedDate || "2026"}
          </div>

          {/* Completion */}
          <div className="text-left space-y-2 bg-black/30 border border-white/5 rounded-2xl p-4">
            <div className="flex justify-between items-center text-xs font-bold">
              <span className="text-slate-400 uppercase tracking-wider">Profile strength</span>
              <span className="text-amber-400">{completion.percent}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${completion.percent}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 rounded-full"
              />
            </div>
            {completion.missing.length > 0 && (
              <p className="text-[10px] text-slate-500 leading-relaxed">
                Missing: {completion.missing.slice(0, 3).join(", ")}
                {completion.missing.length > 3 ? "…" : ""}
              </p>
            )}
          </div>

          {isEditing && (
            <div className="flex flex-wrap justify-center gap-2 pt-1">
              {AVATAR_PRESETS.map((gradient) => (
                <button
                  key={gradient}
                  type="button"
                  onClick={() => onAvatarColorChange(gradient)}
                  className={`w-8 h-8 rounded-full border-2 transition-all ${
                    formData?.avatarColor === gradient
                      ? "border-amber-400 scale-110"
                      : "border-transparent opacity-80 hover:opacity-100"
                  }`}
                  style={{ background: gradient }}
                  aria-label="Avatar color"
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-2 gap-3">
        {statItems.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.05 }}
            whileHover={{ y: -3 }}
            className="rounded-2xl border border-white/5 bg-[#101A2F]/80 backdrop-blur-xl p-4 hover:border-amber-500/25 transition-colors"
          >
            <item.icon size={18} className="text-amber-500 mb-2" />
            <p className="text-lg font-extrabold text-white">{item.value}</p>
            <p className="text-[9px] font-bold text-slate-500 uppercase tracking-wider mt-1">
              {item.label}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.aside>
  );
}
