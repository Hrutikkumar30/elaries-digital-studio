'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function Loading() {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center gap-6 px-4">
      <div className="relative w-20 h-20 flex items-center justify-center">
        <motion.span
          animate={{ rotate: 360 }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-accent-cyan border-r-accent-teal"
        />
        <motion.span
          animate={{ rotate: -360 }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-2 rounded-full border-2 border-transparent border-b-accent-violet border-l-accent-cyan/60"
        />
        <motion.span
          animate={{ scale: [0.85, 1.15, 0.85], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="w-3 h-3 rounded-full bg-accent-cyan shadow-[0_0_16px_#2dd4bf]"
        />
      </div>

      <motion.div
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        className="text-xs font-bold uppercase tracking-[0.3em] text-slate-300"
      >
        HRUTIK<span className="text-accent-cyan">KUMAR</span>
      </motion.div>
    </div>
  );
}
