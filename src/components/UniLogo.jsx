import React from "react";
import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

export default function UniLogo({ light = true, size = "md", className = "" }) {
  const isLight = light;

  return (
    <Link to="/" className={`inline-flex flex-col items-start select-none group ${className}`}>
      <div className="flex items-center gap-2.5">
        
        {/* FestiveFlow Gradient Sparkle Emblem */}
        <div className="relative flex items-center justify-center">
          <div
            className={`rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 ${
              size === "lg" ? "w-11 h-11" : "w-9 h-9"
            } ${
              isLight
                ? "bg-gradient-to-tr from-[#ff1e6f] via-[#a855f7] to-[#6366f1] text-white shadow-pink-500/20"
                : "bg-gradient-to-tr from-[#7e22ce] via-[#ec4899] to-[#ff1e6f] text-white shadow-purple-600/20"
            }`}
          >
            {/* Custom Festival Sparkle Wave SVG */}
            <svg
              className={size === "lg" ? "w-6 h-6" : "w-5 h-5"}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Outer Star Flare */}
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="currentColor" fillOpacity="0.3" />
              {/* Inner Center Sparkle */}
              <path d="M12 7v10M7 12h10" stroke="white" strokeWidth="2.5" />
            </svg>
          </div>

          {/* Glowing Animated Sparkle Badge */}
          <span className="absolute -top-1.5 -right-1.5 text-amber-300 text-xs animate-bounce">
            ✨
          </span>
        </div>

        {/* FestiveFlow Brand Typography */}
        <div className="flex flex-col">
          <div className="flex items-baseline tracking-tight">
            <span
              className={`font-black ${
                size === "lg" ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
              } ${isLight ? "text-white" : "text-slate-900"}`}
            >
              Festive<span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-300 font-extrabold">Flow</span>
            </span>
          </div>
          <span
            className={`text-[8.5px] sm:text-[9px] font-extrabold tracking-wider uppercase -mt-0.5 ${
              isLight ? "text-purple-200/90" : "text-purple-700"
            }`}
          >
            Live Events & Digital Passes
          </span>
        </div>

      </div>
    </Link>
  );
}
