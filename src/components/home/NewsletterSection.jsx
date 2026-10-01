import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Check, X } from 'lucide-react';
import { toast } from 'react-toastify';

const NewsletterSection = () => {
  const [email, setEmail] = useState('');

  const handleAccept = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      toast.warning('Please enter a valid premium email address.');
      return;
    }
    toast.success('✨ Welcome to the inner circle! Private invitation codes will be sent to ' + email);
    setEmail('');
  };

  const handleReject = () => {
    toast.info('You have declined the exclusive newsletter invitation.');
    setEmail('');
  };

  return (
    <section className="py-20 bg-black relative overflow-hidden">
      {/* Dynamic background lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-amber-900/20 via-black to-black pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="bg-slate-900/40 backdrop-blur-2xl border border-amber-500/10 rounded-[28px] p-8 sm:p-12 md:p-16 text-center shadow-[0_0_60px_rgba(245,158,11,0.06)]"
        >
          <div className="w-16 h-16 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto mb-6 border border-amber-500/20">
            <Mail size={24} className="text-amber-500" />
          </div>
          
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4 font-sans">
            Join the Inner Circle
          </h2>
          <p className="text-slate-450 mb-8 max-w-lg mx-auto text-sm md:text-base leading-relaxed text-slate-400">
            Subscribe to our private newsletter to receive exclusive early access to ultra-premium events before they are announced to the public.
          </p>

          <form className="max-w-md mx-auto space-y-6" onSubmit={handleAccept}>
            {/* Center-aligned email input */}
            <div className="w-full flex justify-center">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your premium email..." 
                className="w-full max-w-md text-center bg-black/60 border border-slate-800 rounded-xl px-6 py-4 text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all text-sm font-medium shadow-inner"
              />
            </div>
            
            {/* Center-aligned Accept and Reject buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button 
                type="submit"
                className="w-full sm:w-auto min-w-[160px] bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg hover:shadow-orange-500/25 transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-wider"
              >
                <Check size={16} />
                <span>Accept</span>
              </button>
              <button 
                type="button"
                onClick={handleReject}
                className="w-full sm:w-auto min-w-[160px] bg-slate-950/60 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-450 hover:text-slate-300 text-slate-400 font-bold py-3.5 px-6 rounded-xl transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-wider"
              >
                <X size={16} />
                <span>Reject</span>
              </button>
            </div>
          </form>
          
          <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-8">
            We respect your privacy. Zero spam. Secured with premium encryption.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;
