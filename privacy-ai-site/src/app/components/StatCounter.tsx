"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface Props {
  value: number;
  suffix?: string;
  label: string;
  sublabel?: string;
  duration?: number;
}

export default function StatCounter({
  value,
  suffix = "%",
  label,
  sublabel,
  duration = 2,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const step = value / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.round(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center"
    >
      <div className="font-mono text-5xl md:text-6xl font-bold text-cyan glow-text-cyan tabular-nums">
        {count}
        <span className="text-3xl md:text-4xl">{suffix}</span>
      </div>
      <p className="mt-3 text-text-primary text-sm md:text-base font-medium">
        {label}
      </p>
      {sublabel && (
        <p className="mt-1 text-text-muted text-xs font-mono">{sublabel}</p>
      )}
    </motion.div>
  );
}
