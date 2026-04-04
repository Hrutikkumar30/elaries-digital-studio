import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Testimonial } from '../types';
import { supabaseService } from '../services/supabaseService';

const Testimonials: React.FC = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    supabaseService.getTestimonials().then(setTestimonials);
  }, []);

  useEffect(() => {
    if (testimonials.length === 0) return;
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials]);

  if (testimonials.length === 0) return null;

  return (
    <section className="py-24 bg-ocean-surface/20 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black mb-4 uppercase tracking-tighter italic">Kind <span className="text-accent-main">Words</span></h2>
          <div className="h-1 w-20 bg-accent-main mx-auto" />
        </div>

        <div className="relative min-h-[400px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass p-10 md:p-16 rounded-[40px] text-center max-w-3xl"
            >
              <div className="mb-10 relative">
                <div className="absolute -top-10 -left-6 text-9xl text-accent-main/10 font-serif leading-none">“</div>
                <p className="text-xl md:text-2xl italic leading-relaxed text-gray-300">
                  {testimonials[current].content}
                </p>
              </div>
              
              <div className="flex flex-col items-center gap-4">
                <img 
                  src={testimonials[current].avatar_url} 
                  alt={testimonials[current].name} 
                  className="w-20 h-20 rounded-full border-4 border-accent-main/20 p-1"
                />
                <div>
                  <h4 className="text-xl font-bold text-white uppercase tracking-tight">{testimonials[current].name}</h4>
                  <p className="text-accent-main text-sm font-black uppercase tracking-widest">{testimonials[current].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="absolute bottom-4 flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-3 h-3 rounded-full transition-all ${current === i ? 'bg-accent-main w-8' : 'bg-white/10'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;