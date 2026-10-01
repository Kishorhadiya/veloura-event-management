import { motion } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  Briefcase,
  Globe,
  MapPin,
  FileText,
  Lock,
  Shield,
  Save,
  X,
} from "lucide-react";
import ProfileLuxuryInput from "./ProfileLuxuryInput";
import { BIO_MAX_LENGTH, formatLastLogin } from "../../utils/profileHelpers";

function SectionCard({ title, subtitle, children, delay = 0 }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: [0.4, 0, 0.2, 1] }}
      className="profile-section-card p-6 sm:p-8 lg:p-10"
    >
      <header className="mb-6 pb-5 border-b border-white/[0.06]">
        <h3 className="profile-section-title text-amber-500">{title}</h3>
        {subtitle && <p className="profile-section-subtitle">{subtitle}</p>}
      </header>
      {children}
    </motion.section>
  );
}

export default function ProfileEditor({
  user,
  formData,
  errors,
  getFieldStatus,
  onChange,
  onFieldBlur,
  onSave,
  onCancel,
  isSaving,
  onPasswordChange,
  passwordForm,
  onPasswordFormChange,
}) {
  const gridGap = "grid grid-cols-1 md:grid-cols-2 gap-6";

  return (
    <motion.div
      initial={{ opacity: 0, x: 28 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.55, delay: 0.06, ease: [0.4, 0, 0.2, 1] }}
      className="xl:col-span-8 space-y-10 sm:space-y-12"
    >
      {/* Hero header */}
      <div className="profile-section-card p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <p className="profile-section-title text-amber-500/90">VIP Member Account</p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Personal Profile
            </h1>
            <p className="text-sm font-normal text-slate-400 leading-relaxed">
              Manage your identity, coordinates, and security configurations. Every detail is curated to provide you with seamless VIP access.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <motion.button
              type="button"
              onClick={onCancel}
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="h-12 px-6 rounded-[14px] border border-slate-700/50 bg-slate-900/40 text-slate-300 text-xs font-semibold uppercase tracking-[0.2em] hover:border-slate-500 transition-colors flex items-center justify-center gap-2"
            >
              <X size={16} /> Reset
            </motion.button>
            <motion.button
              type="button"
              onClick={onSave}
              disabled={isSaving}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="profile-btn-primary h-12 px-8 rounded-[14px] text-white text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2 disabled:opacity-50 disabled:pointer-events-none"
            >
              <Save size={16} />
              {isSaving ? "Saving…" : "Save Changes"}
            </motion.button>
          </div>
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave();
        }}
        className="space-y-10 sm:space-y-12"
      >
        {/* Section 1: Personal Information */}
        <SectionCard
          title="Personal Information"
          subtitle="Your primary contact identity used across tickets, passes, and inner-circle communications."
          delay={0.08}
        >
          <div className={gridGap}>
            <ProfileLuxuryInput
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={onChange}
              onBlur={onFieldBlur}
              icon={User}
              required
              error={errors.name}
              status={getFieldStatus("name")}
              helperText="Displayed on your event passes and tickets."
            />
            <ProfileLuxuryInput
              label="Designation / Profession"
              name="role"
              value={formData.role}
              onChange={onChange}
              onBlur={onFieldBlur}
              icon={Briefcase}
              required
              error={errors.role}
              status={getFieldStatus("role")}
              helperText="e.g. VIP Patron, Executive, Organiser"
            />
            <ProfileLuxuryInput
              label="Email Address"
              name="email"
              value={user?.email || ""}
              onChange={() => {}}
              icon={Mail}
              disabled
              status="idle"
              helperText="Protected email address cannot be changed."
            />
            <ProfileLuxuryInput
              label="Mobile Number"
              name="phone"
              value={formData.phone}
              onChange={onChange}
              onBlur={onFieldBlur}
              icon={Phone}
              required
              error={errors.phone}
              status={getFieldStatus("phone")}
              helperText="Include country code for entry notifications."
            />
          </div>
        </SectionCard>

        {/* Section 2: Location Information */}
        <SectionCard 
          title="Location Information" 
          subtitle="Used for localized invitation curations and postal correspondence."
          delay={0.12}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <ProfileLuxuryInput
              label="Country"
              name="country"
              value={formData.country}
              onChange={onChange}
              onBlur={onFieldBlur}
              icon={Globe}
              status={getFieldStatus("country")}
            />
            <ProfileLuxuryInput
              label="State"
              name="state"
              value={formData.state}
              onChange={onChange}
              onBlur={onFieldBlur}
              icon={MapPin}
              status={getFieldStatus("state")}
            />
            <ProfileLuxuryInput
              label="City"
              name="city"
              value={formData.city}
              onChange={onChange}
              onBlur={onFieldBlur}
              icon={MapPin}
              status={getFieldStatus("city")}
            />
            <div className="sm:col-span-2 lg:col-span-3">
              <ProfileLuxuryInput
                label="Street Address"
                name="address"
                value={formData.address}
                onChange={onChange}
                onBlur={onFieldBlur}
                icon={MapPin}
                status={getFieldStatus("address")}
                helperText="Complete VIP billing/shipping address."
              />
            </div>
          </div>
        </SectionCard>

        {/* Section 3: About Me */}
        <SectionCard 
          title="About Me" 
          subtitle="Share your profile biography to display your background to hosts and attendees."
          delay={0.16}
        >
          <ProfileLuxuryInput
            label="Biography"
            name="bio"
            as="textarea"
            value={formData.bio}
            onChange={onChange}
            onBlur={onFieldBlur}
            icon={FileText}
            required
            error={errors.bio}
            status={getFieldStatus("bio")}
            maxLength={BIO_MAX_LENGTH}
            rows={5}
            helperText={`${formData.bio.length} / ${BIO_MAX_LENGTH} characters maximum.`}
          />
        </SectionCard>

        {/* Section 4: Change Password & Security */}
        <SectionCard 
          title="Change Password & Security" 
          subtitle="Manage credentials and protect your access credentials."
          delay={0.2}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Status Panel */}
            <div className="lg:col-span-5 rounded-[18px] border border-white/[0.06] bg-[#050816]/40 p-6 flex flex-col justify-between space-y-4">
              <div>
                <p className="profile-section-title flex items-center gap-2 text-slate-400 text-[10px] tracking-wider mb-2">
                  <Shield size={14} className="text-amber-500" /> Security Status
                </p>
                <p className="text-lg font-bold text-emerald-400">Active & Verified</p>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Your credentials are encrypted using industry-standard hashing protocols.
              </p>
              <div className="text-[11px] font-semibold text-slate-450 border-t border-white/[0.04] pt-3 text-slate-400">
                Last login: <span className="text-amber-500 font-bold">{formatLastLogin()}</span>
              </div>
            </div>

            {/* Change Password Form */}
            <div className="lg:col-span-7 space-y-4 bg-black/20 border border-white/[0.04] rounded-[18px] p-6">
              <p className="profile-section-title flex items-center gap-2 text-slate-400 text-[10px] tracking-wider mb-2">
                <Lock size={14} className="text-amber-500" /> Password Update
              </p>
              <ProfileLuxuryInput
                label="Current Password"
                name="currentPassword"
                type="password"
                value={passwordForm.currentPassword}
                onChange={onPasswordFormChange}
                icon={Lock}
                helperText="Enter your current account password."
              />
              <ProfileLuxuryInput
                label="New Password"
                name="newPassword"
                type="password"
                value={passwordForm.newPassword}
                onChange={onPasswordFormChange}
                icon={Lock}
                helperText="Must be a minimum of 4 characters."
              />
              <motion.button
                type="button"
                onClick={onPasswordChange}
                whileHover={{ scale: 1.01, y: -1 }}
                whileTap={{ scale: 0.99 }}
                className="w-full h-12 rounded-[12px] border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-[0.15em] hover:bg-amber-500/10 transition-all flex items-center justify-center gap-2"
              >
                Update Password
              </motion.button>
            </div>
          </div>
        </SectionCard>

        {/* Responsive Sticky Save Action Bar for Mobile Devices */}
        <div className="lg:hidden sticky bottom-4 z-20 flex gap-3 p-4 rounded-[20px] border border-amber-500/20 bg-[#0A0F1F]/90 backdrop-blur-xl shadow-2xl">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 h-12 rounded-[14px] border border-slate-700/60 text-slate-300 text-xs font-bold uppercase tracking-wider"
          >
            Reset
          </button>
          <button
            type="submit"
            disabled={isSaving}
            className="profile-btn-primary flex-[2] h-12 rounded-[14px] text-white text-xs font-bold uppercase tracking-wider disabled:opacity-50"
          >
            {isSaving ? "Saving…" : "Save Changes"}
          </button>
        </div>
      </form>
    </motion.div>
  );
}
