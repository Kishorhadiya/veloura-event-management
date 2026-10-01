import React from 'react';
import { motion } from 'framer-motion';

const StatsSection = () => {
  const stats = [
    { label: "Premium Events", value: "500+", glow: "shadow-amber-500/20" },
    { label: "Elite Members", value: "50K+", glow: "shadow-purple-500/20" },
    { label: "Global Partners", value: "120+", glow: "shadow-blue-500/20" },
    { label: "VIP Support", value: "24/7", glow: "shadow-rose-500/20" },
  ];

  return (
    <section className="py-20 relative bg-black overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900/50 via-black to-black"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className={`flex flex-col items-center justify-center p-8 rounded-3xl bg-slate-900/40 backdrop-blur-xl border border-white/10 ${stat.glow} shadow-2xl transition-all`}
            >
              <h3 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-400 mb-2">
                {stat.value}
              </h3>
              <p className="text-sm md:text-base text-slate-400 font-medium tracking-wider uppercase">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
