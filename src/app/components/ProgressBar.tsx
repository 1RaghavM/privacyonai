"use client";

import { useEffect, useState } from "react";

export default function ProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-bg-surface/80">
      <div
        className="h-full bg-gradient-to-r from-cyan to-cyan/60 transition-[width] duration-100 ease-out"
        style={{ width: `${progress}%` }}
      />
      <div className="absolute right-4 top-2 font-mono text-[10px] text-text-muted opacity-0 transition-opacity duration-300"
        style={{ opacity: progress > 2 ? 1 : 0 }}>
        {Math.round(progress)}%
      </div>
    </div>
  );
}
