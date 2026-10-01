import React from 'react';
import { motion } from 'framer-motion';

const GallerySection = () => {
  const images = [
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1505236858219-8359eb29e329?q=80&w=600&auto=format&fit=crop"
  ];

  return (
    <section className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-amber-500 text-xs font-bold tracking-widest uppercase mb-2 block">The Archives</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Cinematic <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-300 to-slate-500">Moments</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-4">
            <motion.div 
              whileHover={{ scale: 0.98 }}
              className="h-64 rounded-3xl overflow-hidden relative group cursor-pointer"
            >
              <img src={images[0]} alt="Event 1" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                <span className="text-white font-bold tracking-widest uppercase border border-white/30 px-6 py-2 rounded-full">View Gallery</span>
              </div>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 0.98 }}
              className="h-96 rounded-3xl overflow-hidden relative group cursor-pointer"
            >
              <img src={images[1]} alt="Event 2" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                <span className="text-white font-bold tracking-widest uppercase border border-white/30 px-6 py-2 rounded-full">View Gallery</span>
              </div>
            </motion.div>
          </div>
          <div className="flex flex-col gap-4">
            <motion.div 
              whileHover={{ scale: 0.98 }}
              className="h-96 rounded-3xl overflow-hidden relative group cursor-pointer"
            >
              <img src={images[2]} alt="Event 3" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                <span className="text-white font-bold tracking-widest uppercase border border-white/30 px-6 py-2 rounded-full">View Gallery</span>
              </div>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 0.98 }}
              className="h-64 rounded-3xl overflow-hidden relative group cursor-pointer"
            >
              <img src={images[3]} alt="Event 4" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                <span className="text-white font-bold tracking-widest uppercase border border-white/30 px-6 py-2 rounded-full">View Gallery</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
