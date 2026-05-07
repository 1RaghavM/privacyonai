"use client";

import { useState, useCallback, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";

const DATA_POINTS = [
  "Location history",
  "Search queries",
  "Typing patterns",
  "Voice inflections",
  "Purchase history",
  "Contact list",
  "Browsing habits",
  "Photo metadata",
  "Message sentiment",
  "Scroll behavior",
  "App usage time",
  "Biometric data",
  "Device fingerprint",
  "WiFi connections",
  "Sleep patterns",
];

const PARTICLE_DISTANCES = [
  210, 240, 195, 260, 225, 280, 200, 250, 215, 270, 190, 235, 255, 220, 245,
];

const PARTICLE_POSITIONS = [5,12,21,30,38,44,52,58,65,73,80,87,14,27,35,49,61,70,77,92];

const subscribe = () => () => {};
function useIsMounted() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}

export default function Hero() {
  const mounted = useIsMounted();
  const [agreed, setAgreed] = useState(false);
  const [particles, setParticles] = useState<
    { id: number; label: string; x: number; y: number; angle: number }[]
  >([]);

  const handleAgree = useCallback(() => {
    if (agreed) return;
    setAgreed(true);

    const newParticles = DATA_POINTS.map((label, i) => ({
      id: i,
      label,
      x: 0,
      y: 0,
      angle: (360 / DATA_POINTS.length) * i,
    }));
    setParticles(newParticles);
  }, [agreed]);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 data-lines opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg-deep" />

      {/* Floating particles — client-only to avoid hydration mismatch */}
      {mounted && PARTICLE_POSITIONS.map((pos, i) => (
        <div
          key={i}
          className="data-particle"
          style={{
            left: `${pos}%`,
            animationDuration: `${8 + (i * 0.6)}s`,
            animationDelay: `${(i * 0.5)}s`,
          }}
        />
      ))}

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-mono text-xs tracking-[0.3em] uppercase text-cyan mb-8"
        >
          A Multimodal Investigation
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight mb-6"
        >
          What Big Tech
          <br />
          <span className="glow-text-cyan text-cyan">Actually Does</span>
          <br />
          With Your Data
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          How user data gets used to train AI models&mdash;and why almost nobody
          knows.
        </motion.p>

        {/* The I Agree button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="relative inline-block"
        >
          <AnimatePresence>
            {!agreed && (
              <motion.button
                exit={{ scale: 0.8, opacity: 0 }}
                onClick={handleAgree}
                className="relative px-10 py-4 bg-bg-card border border-border-light rounded-lg font-mono text-sm tracking-wider uppercase cursor-pointer transition-all duration-300 hover:border-cyan hover:bg-bg-card-hover group pulse-ring"
              >
                <span className="relative z-10 text-text-primary group-hover:text-cyan transition-colors">
                  I Agree to Terms & Conditions
                </span>
              </motion.button>
            )}
          </AnimatePresence>

          {/* Exploding data points */}
          <AnimatePresence>
            {agreed &&
              particles.map((p) => {
                const rad = (p.angle * Math.PI) / 180;
                const dist = PARTICLE_DISTANCES[p.id % PARTICLE_DISTANCES.length];
                return (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
                    animate={{
                      opacity: [0, 1, 1, 0],
                      x: Math.cos(rad) * dist,
                      y: Math.sin(rad) * dist,
                      scale: [0, 1.1, 1, 0.8],
                    }}
                    transition={{
                      duration: 2,
                      delay: p.id * 0.06,
                      ease: "easeOut",
                    }}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap"
                  >
                    <span className="font-mono text-[11px] text-red bg-red-dim px-2 py-1 rounded border border-red/20">
                      {p.label}
                    </span>
                  </motion.div>
                );
              })}
          </AnimatePresence>

          {agreed && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.2, duration: 0.8 }}
              className="mt-4"
            >
              <p className="font-mono text-xs text-red">
                You just gave away 15 data points.
              </p>
              <p className="font-mono text-xs text-text-muted mt-1">
                Most users don&apos;t even notice.
              </p>
            </motion.div>
          )}
        </motion.div>

        {/* Byline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
          className="mt-20 flex flex-col items-center gap-2"
        >
          <p className="font-mono text-xs text-text-muted tracking-wider uppercase">
            By Raghav Mehta
          </p>
          <p className="font-mono text-[10px] text-text-muted">
            College Writing &middot; Professor Coleman &middot; May 2026
          </p>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="mt-16"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2"
          >
            <span className="font-mono text-[10px] text-text-muted tracking-widest uppercase">
              Scroll to investigate
            </span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              className="text-text-muted"
            >
              <path
                d="M10 4v12M4 10l6 6 6-6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
