"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";

const DURATION = 2.2; // seconds the loader stays visible per route change
const EASE = [0.76, 0, 0.24, 1] as const;

const BUBBLES = [
  { x: "38%", size: 6, delay: 0.1, dur: 1.6 },
  { x: "44%", size: 10, delay: 0.5, dur: 1.9 },
  { x: "50%", size: 5, delay: 0.3, dur: 1.5 },
  { x: "56%", size: 12, delay: 0.8, dur: 2.0 },
  { x: "62%", size: 7, delay: 0.2, dur: 1.7 },
  { x: "47%", size: 8, delay: 1.1, dur: 1.6 },
  { x: "58%", size: 5, delay: 1.3, dur: 1.4 },
];

const GLYPHS = [
  { t: "</>", x: "14%", y: "22%", d: 0 },
  { t: "{ }", x: "80%", y: "28%", d: 0.4 },
  { t: "=>", x: "20%", y: "72%", d: 0.8 },
  { t: "[ ]", x: "76%", y: "70%", d: 0.2 },
  { t: "&&", x: "48%", y: "12%", d: 0.6 },
];

const NAME = "Hrutik Kumar".split("");

const WAVE =
  "M0 12 Q 30 0 60 12 T 120 12 T 180 12 T 240 12 T 300 12 T 360 12 T 420 12 T 480 12 V 220 H 0 Z";

export const RouteLoaderOverlay: React.FC = () => {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [percent, setPercent] = useState(0);
  const progress = useMotionValue(0);

  useEffect(() => {
    setVisible(true);
    progress.set(0);
    const total = reduceMotion ? 0.5 : DURATION;

    const controls = animate(progress, 100, {
      duration: total - 0.2,
      ease: EASE,
    });
    const unsub = progress.on("change", (v) => setPercent(Math.round(v)));
    const timer = setTimeout(() => setVisible(false), total * 1000);

    return () => {
      controls.stop();
      unsub();
      clearTimeout(timer);
    };
  }, [pathname, progress, reduceMotion]);

  useEffect(() => {
    if (!visible) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [visible]);

  const waveY = 150 - 1.35 * percent; // liquid level inside the letters

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={pathname}
          role="status"
          aria-live="polite"
          aria-label="Loading page"
          className="fixed inset-0 z-[100] overflow-hidden"
          exit={{ transition: { duration: 0.9 } }}
        >
          {/* Curtain panels: split open on exit */}
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 bg-ocean-bg"
            exit={{ y: "-100%" }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-ocean-bg"
            exit={{ y: "100%" }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          />

          {/* Content layer */}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center"
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: "easeIn" }}
          >
            {/* Ambient glows */}
            <motion.div
              aria-hidden
              animate={
                reduceMotion
                  ? undefined
                  : { scale: [1, 1.25, 1], opacity: [0.35, 0.6, 0.35] }
              }
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute h-[28rem] w-[28rem] rounded-full bg-accent-cyan/15 blur-3xl"
            />
            <motion.div
              aria-hidden
              animate={reduceMotion ? undefined : { x: [-40, 40, -40] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute h-72 w-72 translate-y-16 rounded-full bg-accent-violet/15 blur-3xl"
            />

            {/* Floating code glyphs */}
            {!reduceMotion &&
              GLYPHS.map((g) => (
                <motion.span
                  key={g.t}
                  aria-hidden
                  initial={{ opacity: 0, y: 10 }}
                  animate={{
                    opacity: [0, 0.5, 0.25, 0.5],
                    y: [10, -8, 6, -10],
                  }}
                  transition={{
                    duration: 3.2,
                    delay: g.d,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute font-mono text-lg text-accent-cyan/40"
                  style={{ left: g.x, top: g.y }}
                >
                  {g.t}
                </motion.span>
              ))}

            {/* Orbit ring */}
            <div className="relative flex h-[19rem] w-[19rem] items-center justify-center sm:h-[22rem] sm:w-[22rem]">
              {!reduceMotion && (
                <>
                  <motion.div
                    aria-hidden
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 9,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-0 rounded-full border border-dashed border-accent-cyan/25"
                  >
                    <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-accent-cyan shadow-[0_0_18px_#22d3ee]" />
                  </motion.div>
                  <motion.div
                    aria-hidden
                    animate={{ rotate: -360 }}
                    transition={{
                      duration: 14,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-8 rounded-full border border-accent-violet/20"
                  >
                    <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-accent-violet shadow-[0_0_14px_#8b5cf6]" />
                  </motion.div>
                </>
              )}

              {/* Liquid-filled monogram */}
              <svg
                viewBox="0 0 240 150"
                className="relative w-[78%]"
                aria-hidden
              >
                <defs>
                  <linearGradient id="liq-a" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="60%" stopColor="#2dd4bf" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                  <mask id="hk-mask">
                    <text
                      x="120"
                      y="118"
                      textAnchor="middle"
                      fontSize="128"
                      fontWeight="900"
                      fill="white"
                      style={{ letterSpacing: "-4px" }}
                    >
                      HK
                    </text>
                  </mask>
                </defs>

                {/* Outline */}
                <text
                  x="120"
                  y="118"
                  textAnchor="middle"
                  fontSize="128"
                  fontWeight="900"
                  fill="none"
                  stroke="rgba(148,163,184,0.35)"
                  strokeWidth="1.5"
                  style={{ letterSpacing: "-4px" }}
                >
                  HK
                </text>

                {/* Rising waves clipped to the letters */}
                <g mask="url(#hk-mask)">
                  <motion.g
                    animate={{ y: waveY }}
                    transition={{ duration: 0.1, ease: "linear" }}
                  >
                    <motion.path
                      d={WAVE}
                      fill="#8b5cf6"
                      opacity={0.45}
                      initial={{ x: -120 }}
                      animate={reduceMotion ? undefined : { x: [-120, 0] }}
                      transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      transform="translate(0 -4)"
                    />
                    <motion.path
                      d={WAVE}
                      fill="url(#liq-a)"
                      initial={{ x: 0 }}
                      animate={reduceMotion ? undefined : { x: [0, -120] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                  </motion.g>
                </g>
              </svg>

              {/* Bubbles */}
              {!reduceMotion &&
                BUBBLES.map((b, i) => (
                  <motion.span
                    key={i}
                    aria-hidden
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: -110, opacity: [0, 0.9, 0] }}
                    transition={{
                      duration: b.dur,
                      delay: b.delay,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                    className="absolute bottom-[30%] rounded-full border border-accent-cyan/70 bg-accent-cyan/10"
                    style={{ left: b.x, width: b.size, height: b.size }}
                  />
                ))}
            </div>

            {/* Name: letter by letter */}
            <div className="mt-2 flex" aria-hidden>
              {NAME.map((ch, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    delay: 0.15 + i * 0.045,
                    duration: 0.5,
                    ease: "easeOut",
                  }}
                  className="text-xl font-semibold tracking-wide text-white sm:text-2xl"
                >
                  {ch === " " ? "\u00A0" : ch}
                </motion.span>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="mt-2 font-mono text-sm text-slate-400"
            >
              Software Developer
            </motion.p>

            {/* Counter + bar */}
            <div className="mt-8 flex w-64 flex-col items-center gap-3">
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-accent-cyan via-accent-teal to-accent-violet"
                  style={{ width: `${percent}%` }}
                />
              </div>
              <span className="font-mono text-sm tabular-nums text-slate-300">
                {String(percent).padStart(3, "0")}%
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
