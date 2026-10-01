import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const FAQSection = () => {
  const faqs = [
    {
      question: "How do I secure VIP access to closed events?",
      answer: "VIP access is highly curated. You must register an account and apply for verified status. Once approved by our concierge team, you can directly book premium passes for sovereign events."
    },
    {
      question: "What is included in the Luxury Concierge service?",
      answer: "Our concierge service handles private transport, 5-star accommodation bookings, backstage passes, and dedicated on-site assistance ensuring your experience is completely frictionless."
    },
    {
      question: "Can I transfer my premium ticket to someone else?",
      answer: "Yes, tickets can be transferred up to 48 hours before the event through our secure blockchain-verified transfer portal to prevent fraud and ensure authenticity."
    },
    {
      question: "What payment methods are accepted?",
      answer: "We accept all major premium credit cards (Amex Centurion, Visa Infinite), Wire Transfers, and select cryptocurrencies (BTC, ETH) for high-ticket bookings."
    }
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="py-24 bg-slate-950 relative border-t border-white/5">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-amber-500 text-xs font-bold tracking-widest uppercase mb-2 block">Concierge Desk</span>
          <h2 className="text-4xl font-bold text-white tracking-tight">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-slate-800 rounded-2xl bg-slate-900/30 backdrop-blur-md overflow-hidden">
              <button 
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className="text-lg font-bold text-white">{faq.question}</span>
                {activeIndex === index ? <Minus size={20} className="text-amber-500" /> : <Plus size={20} className="text-slate-400" />}
              </button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-slate-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
