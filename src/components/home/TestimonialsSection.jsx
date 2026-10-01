import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Kishor Hadiya",
      role: "CEO, Sterling Global",
      text: "Veloura provided an absolutely seamless luxury experience. The VIP access to the tech summit was unprecedented and perfectly organized.",
      image: "./kishor.jpeg"
    },
    {
      name: "Yogesh Hadiya",
      role: "Director, Apex Ventures",
      text: "The concierge service is world-class. From securing private yacht party tickets to coordinating ground transport, flawless execution.",
      image: "./yogesh.jpeg"
    },
    {
      name: "Isabella Chen",
      role: "Art Collector",
      text: "I rely on Veloura for all international art galas. Their curation of premium events and attention to detail is simply unmatched.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-32 bg-black relative overflow-hidden border-t border-white/5">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/10 rounded-full blur-[120px] z-0"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <Quote size={48} className="mx-auto text-amber-500/30 mb-6" />
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Voices of <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">Excellence</span>
          </h2>
        </motion.div>

        <div className="relative h-[250px] md:h-[200px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 flex flex-col items-center"
            >
              <p className="text-xl md:text-2xl text-slate-300 font-serif italic mb-8 leading-relaxed">
                "{testimonials[currentIndex].text}"
              </p>
              
              <div className="flex items-center gap-4">
                <img src={testimonials[currentIndex].image} alt={testimonials[currentIndex].name} className="w-12 h-12 rounded-full object-cover border-2 border-amber-500/50" />
                <div className="text-left">
                  <div className="text-white font-bold">{testimonials[currentIndex].name}</div>
                  <div className="text-amber-500 text-xs tracking-wider uppercase">{testimonials[currentIndex].role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-4 mt-12">
          <button onClick={prev} className="p-3 rounded-full border border-slate-700 text-slate-400 hover:text-white hover:border-amber-500 transition-colors bg-slate-900/50 backdrop-blur-sm">
            <ChevronLeft size={20} />
          </button>
          <button onClick={next} className="p-3 rounded-full border border-slate-700 text-slate-400 hover:text-white hover:border-amber-500 transition-colors bg-slate-900/50 backdrop-blur-sm">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
