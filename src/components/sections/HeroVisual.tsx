"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import StarBorder from "../animations/StarBorder";

interface HeroVisualProps {
  profileImage?: string | null;
  fullName?: string | null;
  yearsOfExperience?: number | null;
}

export const HeroVisual: React.FC<HeroVisualProps> = ({
  profileImage,
  fullName,
  yearsOfExperience,
}) => {
  const yearsText = yearsOfExperience != null ? `${yearsOfExperience}+` : "2+";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative max-w-md mx-auto lg:ml-auto"
    >
      {/* Main Rounded Image Card with StarBorder */}
      <StarBorder
        as="div"
        color="#2dd4bf"
        trailColor="#0ea5e9"
        duration={13}
        direction="clockwise"
        stars={1}
        trailLength={0.3}
        thickness={1}
        radius={24}
        glow={0.6}
        hover="lap"
        sparkle={false}
        clickPulse
        theme="dark"
        backgroundColor="rgba(22, 48, 80, 0.45)"
        className="!p-2 !block w-full aspect-square shadow-2xl"
      >
        <div className="relative w-full h-full rounded-2xl overflow-hidden bg-ocean-surface">
          <Image
            src={profileImage || "/images/profile.jpg"}
            alt={fullName || "N T Hrutikkumar"}
            fill
            priority
            className="object-cover object-top grayscale hover:grayscale-0 transition-all duration-700"
          />
        </div>
      </StarBorder>

      {/* Floating Glass Badge (Top Right) */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-6 -right-4 sm:-right-6 w-32 h-32 rounded-3xl glass border border-white/20 p-5 flex flex-col justify-center shadow-2xl"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-accent-cyan absolute top-4 right-4 shadow-[0_0_10px_#2dd4bf]" />
        <div className="text-3xl font-extrabold text-white tracking-tight">
          {yearsText}
        </div>
        <div className="text-[11px] font-semibold uppercase tracking-widest text-slate-300 mt-1">
          Years Exp.
        </div>
      </motion.div>
    </motion.div>
  );
};
