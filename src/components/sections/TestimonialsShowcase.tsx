'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { Testimonial } from '@/types/portfolio';

const DURATION_MS = 5000;

export const TestimonialsShowcase: React.FC<{ testimonials: Testimonial[] }> = ({
  testimonials,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (testimonials.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, DURATION_MS);
    return () => clearInterval(timer);
  }, [testimonials.length, activeIndex]);

  if (testimonials.length === 0) return null;

  const active = testimonials[activeIndex];
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);

  return (
    <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      {/* Left Column: Company / Client List with Active Pill & Circular Progress Loader */}
      <div className="lg:col-span-4 flex flex-col gap-2.5">
        {testimonials.map((item, idx) => {
          const isActive = idx === activeIndex;
          const label = item.company || item.client_name;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`relative group flex items-center justify-between text-left px-4 py-3.5 rounded-2xl transition-colors focus:outline-none ${
                isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="testimonial-active-pill"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  className="absolute inset-0 rounded-2xl glass border border-accent-cyan/30 shadow-[0_0_20px_rgba(45,212,191,0.12)] -z-10"
                />
              )}
              <span
                className={`text-lg md:text-xl font-bold tracking-tight transition-transform duration-200 ${
                  isActive ? 'text-white translate-x-1' : 'group-hover:translate-x-1'
                }`}
              >
                {label}
              </span>

              {isActive && testimonials.length > 1 && (
                <svg className="w-6 h-6 -rotate-90 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <circle
                    cx="12"
                    cy="12"
                    r="9"
                    fill="none"
                    stroke="rgba(255,255,255,0.15)"
                    strokeWidth="2.5"
                  />
                  <motion.circle
                    key={activeIndex}
                    cx="12"
                    cy="12"
                    r="9"
                    fill="none"
                    stroke="#2dd4bf"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray={56.55}
                    initial={{ strokeDashoffset: 56.55 }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{ duration: DURATION_MS / 1000, ease: 'linear' }}
                  />
                </svg>
              )}
            </button>
          );
        })}
      </div>

      {/* Right Column: Testimonial Card */}
      <div className="lg:col-span-8">
        <div className="rounded-3xl glass border border-white/15 p-8 md:p-12 shadow-2xl min-h-[260px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <blockquote className="font-[family-name:var(--font-playfair)] italic text-xl md:text-2xl font-normal text-slate-100 leading-relaxed tracking-wide">
                &ldquo;{active.testimonial}&rdquo;
              </blockquote>

              <div className="flex items-center justify-between gap-4 pt-2">
                <div className="flex items-center gap-4">
                  {active.avatar ? (
                    <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-white/15 shrink-0">
                      <Image
                        src={active.avatar}
                        alt={active.client_name}
                        fill
                        className="object-cover object-top scale-125 hover:scale-150 transition-transform duration-300"
                      />
                    </div>
                  ) : (
                    <div className="w-14 h-14 rounded-xl bg-ocean-elevated border border-white/15 flex items-center justify-center text-sm font-bold text-accent-cyan shrink-0">
                      {active.client_name.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <div className="font-bold text-slate-50 text-sm">{active.client_name}</div>
                    <div className="text-xs text-slate-400">
                      {[active.client_role, active.company].filter(Boolean).join(' at ')}
                    </div>
                  </div>
                </div>

                {testimonials.length > 1 && (
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next testimonial"
                    className="p-3 rounded-xl bg-ocean-surface border border-white/10 text-slate-300 hover:text-accent-cyan hover:border-accent-cyan/40 transition-colors"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
