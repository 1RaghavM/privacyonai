"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const STAGES = [
  {
    icon: "👤",
    label: "User",
    desc: "Taps, searches, messages, photos",
    color: "var(--text-primary)",
  },
  {
    icon: "📡",
    label: "Collection",
    desc: "Every interaction is logged",
    color: "var(--amber)",
  },
  {
    icon: "⚙️",
    label: "Processing",
    desc: "Behavioral data extraction",
    color: "var(--cyan)",
  },
  {
    icon: "🧠",
    label: "Prediction",
    desc: "Models forecast your next move",
    color: "var(--cyan)",
  },
  {
    icon: "💰",
    label: "Monetization",
    desc: "Sold to advertisers & third parties",
    color: "var(--red)",
  },
];

export default function DataPipeline() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="w-full max-w-4xl mx-auto py-8">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-0">
        {STAGES.map((stage, i) => (
          <div key={stage.label} className="flex items-center md:flex-col md:items-center flex-1">
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.2, duration: 0.5, ease: "backOut" }}
              className="relative flex flex-col items-center"
            >
              <div
                className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-bg-card border border-border-light flex items-center justify-center text-2xl md:text-3xl"
                style={{
                  borderColor: isInView ? stage.color : undefined,
                  boxShadow: isInView
                    ? `0 0 20px ${stage.color}22`
                    : undefined,
                  transition: "all 0.5s ease",
                  transitionDelay: `${i * 200}ms`,
                }}
              >
                {stage.icon}
              </div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: i * 0.2 + 0.3 }}
                className="mt-3 font-mono text-xs font-bold tracking-wider uppercase"
                style={{ color: stage.color }}
              >
                {stage.label}
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: i * 0.2 + 0.4 }}
                className="mt-1 text-text-muted text-[11px] text-center max-w-[120px] leading-tight"
              >
                {stage.desc}
              </motion.p>
            </motion.div>

            {i < STAGES.length - 1 && (
              <motion.div
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ delay: i * 0.2 + 0.2, duration: 0.4 }}
                className="hidden md:block w-full h-[1px] mt-10 mx-2 origin-left"
                style={{
                  background: `linear-gradient(to right, ${stage.color}44, ${STAGES[i + 1].color}44)`,
                }}
              />
            )}
            {i < STAGES.length - 1 && (
              <motion.div
                initial={{ scaleY: 0 }}
                animate={isInView ? { scaleY: 1 } : {}}
                transition={{ delay: i * 0.2 + 0.2, duration: 0.4 }}
                className="md:hidden w-[1px] h-8 origin-top"
                style={{
                  background: `linear-gradient(to bottom, ${stage.color}44, ${STAGES[i + 1].color}44)`,
                }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Animated data dots traveling the pipeline */}
      {isInView && (
        <div className="hidden md:block relative h-2 mt-[-52px] mx-10">
          {[0, 1, 2].map((dot) => (
            <motion.div
              key={dot}
              initial={{ left: "0%", opacity: 0 }}
              animate={{
                left: ["0%", "100%"],
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                duration: 3,
                delay: dot * 1,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute w-1.5 h-1.5 rounded-full bg-cyan"
              style={{ boxShadow: "0 0 8px var(--cyan)" }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
