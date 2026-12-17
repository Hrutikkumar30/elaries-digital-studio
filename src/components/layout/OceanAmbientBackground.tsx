'use client';

import React from 'react';
import { motion } from 'framer-motion';

export const OceanAmbientBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 80, 0],
          y: [0, -40, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-[10%] -left-[5%] w-[70%] h-[70%] opacity-[0.14] blur-[180px] rounded-full"
        style={{ backgroundColor: 'var(--accent-main)' }}
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -40, 0],
          y: [0, 60, 0],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        className="absolute -bottom-[10%] -right-[5%] w-[70%] h-[70%] opacity-[0.14] blur-[180px] rounded-full"
        style={{ backgroundColor: 'var(--accent-alt)' }}
      />
    </div>
  );
};

