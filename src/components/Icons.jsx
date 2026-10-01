import React from "react";

// Standard styling helper for line icons
const baseSvgProps = (size = 20, className = "") => ({
  xmlns: "http://www.w3.org/2000/svg",
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: className
});

export const Icons = {
  Search: ({ size = 20, className = "" }) => (
    <svg {...baseSvgProps(size, className)}>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  ),
  Calendar: ({ size = 20, className = "" }) => (
    <svg {...baseSvgProps(size, className)}>
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  ),
  MapPin: ({ size = 20, className = "" }) => (
    <svg {...baseSvgProps(size, className)}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  Star: ({ size = 16, className = "", fill = "none" }) => (
    <svg {...baseSvgProps(size, className)} fill={fill}>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  Heart: ({ size = 20, className = "", fill = "none" }) => (
    <svg {...baseSvgProps(size, className)} fill={fill} stroke={fill !== "none" ? "none" : "currentColor"}>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  ),
  Clock: ({ size = 20, className = "" }) => (
    <svg {...baseSvgProps(size, className)}>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  ArrowRight: ({ size = 20, className = "" }) => (
    <svg {...baseSvgProps(size, className)}>
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  ),
  ArrowLeft: ({ size = 20, className = "" }) => (
    <svg {...baseSvgProps(size, className)}>
      <path d="m12 19-7-7 7-7M19 12H5" />
    </svg>
  ),
  ChevronLeft: ({ size = 20, className = "" }) => (
    <svg {...baseSvgProps(size, className)}>
      <path d="m15 18-6-6 6-6" />
    </svg>
  ),
  ChevronRight: ({ size = 20, className = "" }) => (
    <svg {...baseSvgProps(size, className)}>
      <path d="m9 18 6-6-6-6" />
    </svg>
  ),
  User: ({ size = 20, className = "" }) => (
    <svg {...baseSvgProps(size, className)}>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
  Globe: ({ size = 20, className = "" }) => (
    <svg {...baseSvgProps(size, className)}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" />
    </svg>
  ),
  Sparkles: ({ size = 20, className = "", fill = "none" }) => (
    <svg {...baseSvgProps(size, className)} fill={fill}>
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    </svg>
  ),
  Ticket: ({ size = 20, className = "" }) => (
    <svg {...baseSvgProps(size, className)}>
      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      <path d="M9 5v14M15 5v14" />
    </svg>
  ),
  Trophy: ({ size = 20, className = "" }) => (
    <svg {...baseSvgProps(size, className)}>
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34M12 2a7 7 0 0 0-7 7c0 3.18 2.12 5.86 5 6.71V2h2Z" />
    </svg>
  ),
  Compass: ({ size = 20, className = "" }) => (
    <svg {...baseSvgProps(size, className)}>
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  ),
  Volume2: ({ size = 20, className = "" }) => (
    <svg {...baseSvgProps(size, className)}>
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  ),
  Cpu: ({ size = 20, className = "" }) => (
    <svg {...baseSvgProps(size, className)}>
      <rect width="16" height="16" x="4" y="4" rx="2" ry="2" />
      <path d="M9 9h6v6H9zM9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3" />
    </svg>
  ),
  Briefcase: ({ size = 20, className = "" }) => (
    <svg {...baseSvgProps(size, className)}>
      <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      <rect width="20" height="14" x="2" y="6" rx="2" />
    </svg>
  ),
  Coffee: ({ size = 20, className = "" }) => (
    <svg {...baseSvgProps(size, className)}>
      <path d="M17 8h1a4 4 0 1 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
      <line x1="6" y1="2" x2="6" y2="4" />
      <line x1="10" y1="2" x2="10" y2="4" />
      <line x1="14" y1="2" x2="14" y2="4" />
    </svg>
  ),
  Check: ({ size = 20, className = "" }) => (
    <svg {...baseSvgProps(size, className)}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  Close: ({ size = 20, className = "" }) => (
    <svg {...baseSvgProps(size, className)}>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
};
