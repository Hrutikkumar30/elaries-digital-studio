"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useReducedMotion,
} from "framer-motion";
import { Pause, Play, Volume1, Volume2, VolumeX } from "lucide-react";

const DEFAULT_VOLUME = 0.6;
const STORAGE_KEY = "portfolio-music";
const RING_R = 32;
const RING_C = 2 * Math.PI * RING_R;
const BARS = 28;

type Saved = { volume: number; userPaused: boolean };

const readSaved = (): Saved => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw)
      return { volume: DEFAULT_VOLUME, userPaused: false, ...JSON.parse(raw) };
  } catch {}
  return { volume: DEFAULT_VOLUME, userPaused: false };
};

const writeSaved = (data: Saved) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {}
};

export const BackgroundMusic: React.FC<{
  src?: string;
  title?: string;
  artist?: string;
}> = ({
  src = "/audio/portfolio.mp3",
  title = "Portfolio theme",
  artist = "Hrutik Kumar",
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const fadeRef = useRef<{ stop: () => void } | null>(null);
  const volumeRef = useRef(DEFAULT_VOLUME);
  const userPausedRef = useRef(false);
  const resumeOnVisibleRef = useRef(false);
  const reduceMotion = useReducedMotion();

  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(DEFAULT_VOLUME);
  const [muted, setMuted] = useState(false);
  const [hover, setHover] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [inviteVisible, setInviteVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  const showCard = hover || pinned;

  /* ---------- audio helpers ---------- */

  const setupAnalyser = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || analyserRef.current) return;
    try {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new Ctx();
      const source = ctx.createMediaElementSource(audio);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.82;
      source.connect(analyser);
      analyser.connect(ctx.destination);
      ctxRef.current = ctx;
      analyserRef.current = analyser;
    } catch {
      /* fall back to the synthetic visualizer */
    }
  }, []);

  const fadeTo = useCallback(
    (target: number, duration = 0.6, onDone?: () => void) => {
      const audio = audioRef.current;
      if (!audio) return;
      fadeRef.current?.stop();
      fadeRef.current = animate(audio.volume, target, {
        duration,
        ease: "easeInOut",
        onUpdate: (v) => {
          audio.volume = Math.min(1, Math.max(0, v));
        },
        onComplete: onDone,
      });
    },
    [],
  );

  const play = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return false;
    try {
      setupAnalyser();
      ctxRef.current?.resume().catch(() => {});
      audio.volume = 0;
      await audio.play();
      fadeTo(volumeRef.current, 1.2);
      setBlocked(false);
      return true;
    } catch {
      return false;
    }
  }, [fadeTo, setupAnalyser]);

  const pause = useCallback(() => {
    fadeTo(0, 0.4, () => audioRef.current?.pause());
  }, [fadeTo]);

  /* ---------- lifecycle ---------- */

  useEffect(() => {
    const saved = readSaved();
    volumeRef.current = saved.volume;
    userPausedRef.current = saved.userPaused;
    setVolume(saved.volume);

    if (saved.userPaused) return;

    let cleanup = () => {};
    play().then((ok) => {
      if (ok) return;
      setBlocked(true);
      const onFirst = (e: Event) => {
        const target = e.target as HTMLElement | null;
        if (target?.closest('[data-music-toggle="true"]')) return;
        play();
        cleanup();
      };
      window.addEventListener("pointerdown", onFirst);
      window.addEventListener("keydown", onFirst);
      cleanup = () => {
        window.removeEventListener("pointerdown", onFirst);
        window.removeEventListener("keydown", onFirst);
      };
    });

    return () => cleanup();
  }, [play]);

  // Hide the "tap to play" invite after a while (the disc keeps pulsing)
  useEffect(() => {
    if (!blocked) return;
    setInviteVisible(true);
    const t = setTimeout(() => setInviteVisible(false), 12000);
    return () => clearTimeout(t);
  }, [blocked]);

  // Pause when the tab is hidden, resume when it comes back
  useEffect(() => {
    const onVisibility = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (document.hidden && !audio.paused) {
        resumeOnVisibleRef.current = true;
        audio.pause();
      } else if (
        !document.hidden &&
        resumeOnVisibleRef.current &&
        !userPausedRef.current
      ) {
        resumeOnVisibleRef.current = false;
        play();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [play]);

  // Close the pinned card when clicking elsewhere
  useEffect(() => {
    if (!pinned) return;
    const onDown = (e: PointerEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setPinned(false);
    };
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, [pinned]);

  // Cleanup audio context on unmount
  useEffect(() => {
    return () => {
      fadeRef.current?.stop();
      ctxRef.current?.close().catch(() => {});
    };
  }, []);

  /* ---------- visualizer ---------- */

  useEffect(() => {
    if (!showCard) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx2d = canvas.getContext("2d");
    if (!ctx2d) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssW = canvas.clientWidth || 232;
    const cssH = canvas.clientHeight || 56;
    canvas.width = cssW * dpr;
    canvas.height = cssH * dpr;

    const analyser = analyserRef.current;
    const buf = analyser ? new Uint8Array(analyser.frequencyBinCount) : null;
    let raf = 0;

    const draw = (t: number, flat: boolean) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx2d.clearRect(0, 0, w, h);

      const gap = 3 * dpr;
      const bw = (w - gap * (BARS - 1)) / BARS;
      const grad = ctx2d.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, "#22d3ee");
      grad.addColorStop(0.55, "#2dd4bf");
      grad.addColorStop(1, "#8b5cf6");
      ctx2d.fillStyle = grad;

      if (analyser && buf) analyser.getByteFrequencyData(buf);

      for (let i = 0; i < BARS; i++) {
        let v: number;
        if (flat) {
          v = 0.06;
        } else if (analyser && buf) {
          const idx = 2 + Math.floor((i * buf.length * 0.65) / BARS);
          v = buf[idx] / 255;
        } else {
          v =
            0.18 +
            0.5 *
              Math.abs(
                Math.sin(t / 280 + i * 0.55) * Math.sin(t / 900 + i * 0.22),
              );
        }
        const bh = Math.max(3 * dpr, v * h);
        const x = i * (bw + gap);
        const y = (h - bh) / 2;
        ctx2d.beginPath();
        if (ctx2d.roundRect) ctx2d.roundRect(x, y, bw, bh, bw / 2);
        else ctx2d.rect(x, y, bw, bh);
        ctx2d.fill();
      }
    };

    if (!playing || reduceMotion) {
      draw(0, !playing);
      return;
    }

    const loop = (t: number) => {
      draw(t, false);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [showCard, playing, reduceMotion]);

  /* ---------- actions ---------- */

  const startPlayback = () => {
    userPausedRef.current = false;
    writeSaved({ volume: volumeRef.current, userPaused: false });
    play();
  };

  const stopPlayback = () => {
    userPausedRef.current = true;
    writeSaved({ volume: volumeRef.current, userPaused: true });
    pause();
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) startPlayback();
    else stopPlayback();
  };

  // Disc: starts playback when silent, otherwise pins/unpins the card (touch friendly)
  const onDiscClick = () => {
    if (!playing) {
      startPlayback();
      return;
    }
    setPinned((p) => !p);
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const next = !muted;
    audio.muted = next;
    setMuted(next);
  };

  const onVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = Number(e.target.value);
    volumeRef.current = v;
    setVolume(v);
    fadeRef.current?.stop();
    const audio = audioRef.current;
    if (audio) {
      audio.volume = v;
      if (muted && v > 0) {
        audio.muted = false;
        setMuted(false);
      }
    }
    writeSaved({ volume: v, userPaused: userPausedRef.current });
  };

  const effectiveVolume = muted ? 0 : volume;
  const VolumeIcon =
    effectiveVolume === 0 ? VolumeX : effectiveVolume < 0.5 ? Volume1 : Volume2;
  const statusText = playing
    ? muted
      ? "Muted"
      : "Now playing"
    : blocked
      ? "Sound is off"
      : "Paused";
  const showInvite = !playing && blocked && inviteVisible && !showCard;
  const silent = !playing || muted;

  return (
    <>
      <audio
        ref={audioRef}
        src={src}
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => {
          const a = e.currentTarget;
          if (a.duration) setProgress(a.currentTime / a.duration);
        }}
      />

      <div
        ref={containerRef}
        data-music-toggle="true"
        className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node))
            setHover(false);
        }}
      >
        {/* ---------- Expanded player card ---------- */}
        <AnimatePresence>
          {showCard && (
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              style={{ transformOrigin: "bottom right" }}
              className="relative w-72 overflow-hidden rounded-3xl border border-white/10 bg-ocean-bg/85 p-4 shadow-2xl backdrop-blur-xl"
            >
              {/* top glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 left-1/2 h-32 w-56 -translate-x-1/2 rounded-full bg-accent-cyan/20 blur-3xl"
              />

              <div className="relative flex items-center gap-3">
                <div className="min-w-0 flex-1 leading-tight">
                  <p className="truncate text-sm font-semibold text-white">
                    {title}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-400">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        playing && !muted
                          ? "bg-accent-teal shadow-[0_0_8px_#2dd4bf]"
                          : "bg-slate-500"
                      }`}
                    />
                    {statusText} · {artist}
                  </p>
                </div>

                <motion.button
                  type="button"
                  onClick={togglePlay}
                  whileTap={{ scale: 0.9 }}
                  whileHover={{ scale: 1.06 }}
                  aria-label={playing ? "Pause music" : "Play music"}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent-cyan to-accent-violet text-ocean-bg shadow-lg shadow-accent-cyan/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
                >
                  {playing ? (
                    <Pause className="h-4 w-4 fill-current" />
                  ) : (
                    <Play className="ml-0.5 h-4 w-4 fill-current" />
                  )}
                </motion.button>
              </div>

              {/* visualizer */}
              <canvas
                ref={canvasRef}
                aria-hidden="true"
                className="relative mt-4 block h-14 w-full"
              />

              {/* volume */}
              <div className="relative mt-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={muted ? "Unmute" : "Mute"}
                  aria-pressed={muted}
                  className="text-slate-300 transition-colors hover:text-accent-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-cyan"
                >
                  <VolumeIcon className="h-4 w-4" />
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={effectiveVolume}
                  onChange={onVolume}
                  aria-label="Music volume"
                  style={{
                    background: `linear-gradient(to right, #22d3ee ${effectiveVolume * 100}%, rgba(255,255,255,0.15) ${effectiveVolume * 100}%)`,
                  }}
                  className="h-1 w-full cursor-pointer appearance-none rounded-full [&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-white [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-[0_0_10px_#22d3ee]"
                />
                <span className="w-8 text-right font-mono text-[11px] tabular-nums text-slate-400">
                  {Math.round(effectiveVolume * 100)}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ---------- Disc + invite ---------- */}
        <div className="flex items-center gap-3">
          {/* Muted / blocked invite */}
          <AnimatePresence>
            {showInvite && (
              <motion.button
                type="button"
                onClick={startPlayback}
                initial={{ opacity: 0, x: 16, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 12, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                className="flex items-center gap-3 rounded-full border border-white/10 bg-ocean-bg/90 py-2 pl-4 pr-5 shadow-xl backdrop-blur-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-cyan"
              >
                {/* flat, sleepy equalizer */}
                <span
                  className="flex h-4 items-center gap-[3px]"
                  aria-hidden="true"
                >
                  {[0, 1, 2, 3, 4].map((i) => (
                    <motion.span
                      key={i}
                      animate={
                        reduceMotion
                          ? undefined
                          : { height: ["2px", "7px", "2px"] }
                      }
                      transition={{
                        duration: 1.8,
                        repeat: Infinity,
                        delay: i * 0.18,
                        ease: "easeInOut",
                      }}
                      style={{ height: 2 }}
                      className="w-[3px] rounded-full bg-slate-400"
                    />
                  ))}
                </span>
                <span className="text-left leading-tight">
                  <span className="block text-sm font-medium text-white">
                    Turn the sound on
                  </span>
                  <span className="block text-[11px] text-slate-400">
                    Click anywhere to play
                  </span>
                </span>
              </motion.button>
            )}
          </AnimatePresence>

          <div className="relative h-14 w-14">
            {/* ripple rings while waiting for a tap */}
            {blocked &&
              !playing &&
              !reduceMotion &&
              [0, 0.8].map((d) => (
                <motion.span
                  key={d}
                  aria-hidden="true"
                  animate={{ scale: [1, 1.9], opacity: [0.55, 0] }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    delay: d,
                    ease: "easeOut",
                  }}
                  className="pointer-events-none absolute inset-0 rounded-full border border-accent-cyan"
                />
              ))}

            {/* glow while playing */}
            {playing && !reduceMotion && (
              <motion.span
                aria-hidden="true"
                animate={{ opacity: [0.35, 0.7, 0.35], scale: [1, 1.12, 1] }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute -inset-2 rounded-full bg-accent-cyan/30 blur-xl"
              />
            )}

            {/* progress ring */}
            <svg
              viewBox="0 0 68 68"
              aria-hidden="true"
              className="pointer-events-none absolute -inset-[6px] h-[68px] w-[68px] -rotate-90"
            >
              <defs>
                <linearGradient id="music-ring" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
              <circle
                cx="34"
                cy="34"
                r={RING_R}
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="2"
              />
              <circle
                cx="34"
                cy="34"
                r={RING_R}
                fill="none"
                stroke="url(#music-ring)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={RING_C}
                strokeDashoffset={RING_C * (1 - (playing ? progress : 0))}
                style={{ transition: "stroke-dashoffset 0.5s linear" }}
              />
            </svg>

            <motion.button
              type="button"
              onClick={onDiscClick}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.93 }}
              aria-label={
                playing ? "Open music controls" : "Play background music"
              }
              aria-expanded={showCard}
              className="relative h-14 w-14 rounded-full shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-cyan"
            >
              {/* spinning vinyl */}
              <span
                aria-hidden="true"
                className="absolute inset-0 animate-[spin_5s_linear_infinite] rounded-full border border-white/15"
                style={{
                  animationPlayState:
                    playing && !reduceMotion ? "running" : "paused",
                  background:
                    "conic-gradient(from 30deg, rgba(255,255,255,0.12), transparent 18%, rgba(255,255,255,0.08) 40%, transparent 58%, rgba(255,255,255,0.12) 78%, transparent), repeating-radial-gradient(circle at center, #0a1220 0 2px, #131f35 2px 3px)",
                }}
              >
                {/* label */}
                <span className="absolute left-1/2 top-1/2 flex h-[22px] w-[22px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-accent-cyan via-accent-teal to-accent-violet">
                  <span className="h-1.5 w-1.5 rounded-full bg-ocean-bg" />
                </span>
              </span>

              {/* muted veil + icon */}
              <AnimatePresence>
                {silent && (
                  <motion.span
                    key="veil"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex items-center justify-center rounded-full bg-ocean-bg/60 backdrop-blur-[1px]"
                  >
                    <motion.span
                      animate={
                        reduceMotion ? undefined : { scale: [1, 1.12, 1] }
                      }
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-ocean-bg/90 text-accent-cyan ring-1 ring-accent-cyan/40"
                    >
                      {playing ? (
                        <VolumeX className="h-4 w-4" />
                      ) : (
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      )}
                    </motion.span>
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>
    </>
  );
};
