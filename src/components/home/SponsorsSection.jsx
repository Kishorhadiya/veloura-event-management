import React from 'react';
import { motion } from 'framer-motion';

const SponsorsSection = () => {
  const sponsors = [
    "ROLEX", "TESLA", "MOËT & CHANDON", "ASTON MARTIN", "RITZ-CARLTON", "PORSCHE", "AMEX PLATINUM", "LOUIS VUITTON"
  ];

  return (
    <section className="py-12 bg-slate-950 border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
        <span className="text-[10px] text-slate-500 font-bold tracking-[0.3em] uppercase">Trusted by Global Luxury Brands</span>
      </div>

      <div className="relative flex overflow-x-hidden">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-16 md:gap-32 py-4">
          {[...sponsors, ...sponsors, ...sponsors].map((sponsor, index) => (
            <span key={`${sponsor}-${index}`} className="text-2xl md:text-3xl font-extrabold text-slate-800 tracking-tighter uppercase select-none hover:text-slate-700 transition-colors">
              {sponsor}
            </span>
          ))}
        </div>
        
        {/* Gradients to smooth edges */}
        <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none"></div>
      </div>
    </section>
  );
};

export default SponsorsSection;
