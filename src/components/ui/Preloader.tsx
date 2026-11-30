"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { profile } from "@/data/profile";

export function Preloader() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setVisible(false);
      return;
    }

    const start = performance.now();
    const duration = 1800;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      // Ease-out cubic progress
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 250);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-zinc-50 px-6 dark:bg-zinc-950"
        >
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex w-full max-w-xs flex-col items-center gap-4"
          >
            <div className="flex items-center gap-2 font-mono text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              <span>{profile.brand}</span>
            </div>

            <div className="h-1 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div
                className="h-full rounded-full bg-zinc-900 transition-[width] duration-75 ease-out dark:bg-zinc-100"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex w-full items-center justify-between font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              <span>loading portfolio</span>
              <span className="tabular-nums">{progress}%</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
