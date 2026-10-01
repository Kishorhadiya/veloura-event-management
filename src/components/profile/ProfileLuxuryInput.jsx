import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertCircle } from "lucide-react";

export default function ProfileLuxuryInput({
  label,
  name,
  value,
  onChange,
  onBlur,
  type = "text",
  icon: Icon,
  placeholder = " ",
  disabled = false,
  error,
  status = "idle", // idle | valid | error
  required,
  as = "input",
  rows = 5,
  maxLength,
  hint,
  helperText,
}) {
  const [focused, setFocused] = useState(false);
  const filled = Boolean(String(value ?? "").trim());
  const floated = focused || filled || disabled;
  const isTextarea = as === "textarea";

  const shellClass = [
    "profile-input-shell",
    isTextarea && "profile-input-shell--textarea",
    focused && !disabled && "profile-input-shell--focus",
    status === "valid" && !focused && "profile-input-shell--valid",
    (status === "error" || error) && "profile-input-shell--error",
    disabled && "profile-input-shell--disabled",
  ]
    .filter(Boolean)
    .join(" ");

  const inputClass = [
    "w-full bg-transparent border-none outline-none text-slate-100 font-medium",
    "text-[0.9375rem] leading-normal placeholder:text-transparent",
    disabled ? "cursor-not-allowed text-slate-500" : "",
    isTextarea
      ? "min-h-[120px] resize-y pt-7 pb-3 pl-12 pr-11"
      : "h-[3.25rem] pt-5 pb-2 pl-12 pr-11",
  ].join(" ");

  const handleFocus = () => setFocused(true);
  const handleBlur = (e) => {
    setFocused(false);
    onBlur?.(e);
  };

  return (
    <div className="profile-field-group w-full">
      <div className={shellClass}>
        {Icon && (
          <Icon
            size={18}
            className={`absolute left-4 z-10 pointer-events-none transition-colors duration-200 ${
              isTextarea ? "top-5" : "top-1/2 -translate-y-1/2"
            } ${
              error || status === "error"
                ? "text-rose-400"
                : focused
                  ? "text-amber-400"
                  : "text-slate-500"
            }`}
          />
        )}

        <label
          htmlFor={name}
          className={[
            "profile-floating-label",
            floated && "profile-floating-label--floated",
            isTextarea && "profile-floating-label--textarea",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {label}
          {required && !floated ? " *" : ""}
        </label>

        {isTextarea ? (
          <textarea
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            disabled={disabled}
            rows={rows}
            maxLength={maxLength}
            placeholder={placeholder}
            className={inputClass}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${name}-error` : hint ? `${name}-hint` : undefined}
          />
        ) : (
          <input
            id={name}
            name={name}
            type={type}
            value={value}
            onChange={onChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            disabled={disabled}
            placeholder={placeholder}
            className={inputClass}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${name}-error` : hint ? `${name}-hint` : undefined}
          />
        )}

        <AnimatePresence mode="wait">
          {(status === "valid" || status === "error" || error) && !focused && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2 }}
              className={`absolute right-4 ${isTextarea ? "top-5" : "top-1/2 -translate-y-1/2"}`}
            >
              {status === "valid" && !error ? (
                <CheckCircle2 size={18} className="text-emerald-400" aria-hidden />
              ) : (
                <AlertCircle size={18} className="text-rose-400" aria-hidden />
              )}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-2 min-h-[1.125rem] px-1">
        <AnimatePresence mode="wait">
          {error ? (
            <motion.p
              key="error"
              id={`${name}-error`}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-xs font-medium text-rose-400/95"
            >
              {error}
            </motion.p>
          ) : helperText || hint ? (
            <motion.p
              key="hint"
              id={`${name}-hint`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs font-normal text-slate-500/90"
            >
              {helperText || hint}
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
