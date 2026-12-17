'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface SpinningBadgeProps {
  text?: string;
  href?: string;
}

export const SpinningBadge: React.FC<SpinningBadgeProps> = ({
  text = "HIRE ME • LET'S COLLABORATE • ",
  href = '/contact',
}) => {
  return (
    <Link
      href={href}
      aria-label="Hire Me"
      className="group relative inline-flex items-center justify-center w-28 h-28 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
    >
      <motion.svg
        viewBox="0 0 120 120"
        className="w-full h-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
      >
        <defs>
          <path
            id="spinning-badge-circle"
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text
          fill="#cbd5e1"
          fontSize="10.2"
          fontWeight="700"
          letterSpacing="2.4"
          className="uppercase"
        >
          <textPath href="#spinning-badge-circle" startOffset="0%">
            {text}
          </textPath>
        </text>
      </motion.svg>

      <span className="absolute w-14 h-14 rounded-full glass border border-white/20 flex items-center justify-center text-white group-hover:bg-accent-cyan group-hover:text-ocean-bg transition-colors shadow-lg">
        <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
      </span>
    </Link>
  );
};

