import React from "react";
import { Link } from "react-router-dom";

export default function AddEventBannerSection() {
  return (
    <section className="py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#9333ea] via-[#a855f7] to-[#c084fc] shadow-2xl p-8 sm:p-12 text-white">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Vector Illustration */}
            <div className="md:col-span-6 flex justify-center md:justify-start">
              <div className="relative w-full max-w-sm">
                {/* SVG Illustration of two students collaborating on couch */}
                <svg
                  viewBox="0 0 500 350"
                  className="w-full h-auto drop-shadow-xl"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Couch Back */}
                  <rect x="70" y="140" width="360" height="150" rx="30" fill="#4c1d95" />
                  <rect x="50" y="190" width="400" height="80" rx="20" fill="#3b0764" />
                  
                  {/* Person 1 (Left - Female with laptop) */}
                  {/* Body */}
                  <path d="M120 180 C120 150, 160 150, 160 180 L170 260 L110 260 Z" fill="#2dd4bf" />
                  {/* Legs */}
                  <path d="M115 260 L100 310 L140 310 L135 260 Z" fill="#1e293b" />
                  {/* Head */}
                  <circle cx="140" cy="120" r="28" fill="#fbcfe8" />
                  {/* Hair */}
                  <path d="M115 120 C115 85, 165 85, 165 120 C165 140, 160 150, 160 150 C140 145, 120 145, 115 150 Z" fill="#1e1b4b" />
                  {/* Glasses */}
                  <circle cx="132" cy="118" r="6" stroke="#000" strokeWidth="2" />
                  <circle cx="148" cy="118" r="6" stroke="#000" strokeWidth="2" />
                  <line x1="138" y1="118" x2="142" y2="118" stroke="#000" strokeWidth="2" />

                  {/* Person 2 (Right - Male with laptop) */}
                  {/* Body */}
                  <path d="M330 180 C330 150, 370 150, 370 180 L380 260 L320 260 Z" fill="#f97316" />
                  {/* Legs */}
                  <path d="M335 260 L320 310 L360 310 L355 260 Z" fill="#334155" />
                  {/* Head */}
                  <circle cx="350" cy="118" r="28" fill="#fed7aa" />
                  {/* Hair */}
                  <path d="M325 110 C325 80, 375 80, 375 105 C370 100, 360 95, 340 95 Z" fill="#7c2d12" />
                  {/* Glasses */}
                  <circle cx="342" cy="116" r="6" stroke="#000" strokeWidth="2" />
                  <circle cx="358" cy="116" r="6" stroke="#000" strokeWidth="2" />
                  <line x1="348" y1="116" x2="352" y2="116" stroke="#000" strokeWidth="2" />

                  {/* Laptop on lap */}
                  <rect x="235" y="195" width="70" height="45" rx="4" fill="#f8fafc" />
                  <polygon points="220,240 320,240 310,248 230,248" fill="#cbd5e1" />
                  <circle cx="270" cy="217" r="5" fill="#94a3b8" />

                  {/* Floating decorative elements */}
                  <circle cx="80" cy="80" r="16" fill="rgba(255,255,255,0.2)" />
                  <circle cx="430" cy="100" r="24" fill="rgba(255,255,255,0.15)" />
                  <path d="M220 70 Q240 50, 260 70 T300 70" stroke="rgba(255,255,255,0.4)" strokeWidth="4" fill="none" />
                </svg>
              </div>
            </div>

            {/* Right Column: Heading & CTA */}
            <div className="md:col-span-6 space-y-4 text-center md:text-left">
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Add Your Loving Event
              </h2>
              <p className="text-sm sm:text-base text-purple-100 font-normal leading-relaxed max-w-lg">
                Host a live concert, tech summit, masterclass, or community celebration. Reach thousands of attendees and manage digital passes seamlessly on Veloura.
              </p>
              <div className="pt-4">
                <Link
                  to="/create-event"
                  className="bg-[#ff1e6f] hover:bg-[#e0155d] text-white text-sm font-extrabold py-3.5 px-8 rounded-full shadow-lg hover:shadow-pink-500/40 transition-all inline-block cursor-pointer"
                >
                  Publish Your Event
                </Link>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
