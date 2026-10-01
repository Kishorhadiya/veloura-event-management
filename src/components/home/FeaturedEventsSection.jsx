import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { EventContext } from '../../context/EventContext';
import { EventCard } from '../EventCard';
import { ArrowRight } from 'lucide-react';

const FeaturedEventsSection = () => {
  const { events } = useContext(EventContext);
  const navigate = useNavigate();

  // Get top 3 featured events (mock logic: just take first 3)
  const featuredEvents = events.filter((e) => e?.id).slice(0, 3);

  return (
    <section className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-amber-500 text-xs font-bold tracking-widest uppercase mb-2 block">Curated Masterpieces</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
              Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-300 to-slate-600">VIP Access</span>
            </h2>
          </motion.div>

          <motion.button 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onClick={() => navigate('/Events')}
            className="flex items-center gap-2 text-slate-300 hover:text-amber-400 font-bold tracking-wide transition-colors group"
          >
            View All Experiences
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredEvents.map((event, index) => (
            <motion.div 
              key={event.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <EventCard event={event} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedEventsSection;
