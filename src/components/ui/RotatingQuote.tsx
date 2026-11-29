"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { quotes } from "@/data/quotes";

const ROTATION_INTERVAL_MS = 8000;

export function RotatingQuote() {
  const [index, setIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (quotes.length <= 1) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % quotes.length);
    }, ROTATION_INTERVAL_MS);

    return () => clearInterval(timer);
  }, []);

  const current = quotes[index] ?? quotes[0];

  return (
    <div
      onClick={() => setIndex((prev) => (prev + 1) % quotes.length)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setIndex((prev) => (prev + 1) % quotes.length);
        }
      }}
      aria-label="Inspirational quote, click to show next quote"
      className="cursor-pointer p-6 transition-colors hover:bg-zinc-100/70 sm:p-7 dark:hover:bg-zinc-900/30"
    >
      <span
        aria-hidden="true"
        className="mb-3 block font-serif text-3xl leading-none text-zinc-400 dark:text-zinc-500"
      >
        &ldquo;
      </span>

      <div className="min-h-[4.5rem]">
        {shouldReduceMotion ? (
          <div>
            <blockquote className="text-base font-semibold leading-relaxed text-zinc-900 dark:text-zinc-100">
              {current.text}
            </blockquote>
            <p className="mt-4 text-right text-xs text-zinc-500 dark:text-zinc-400">
              — {current.author}
            </p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <blockquote className="text-base font-semibold leading-relaxed text-zinc-900 dark:text-zinc-100">
                {current.text}
              </blockquote>
              <p className="mt-4 text-right text-xs text-zinc-500 dark:text-zinc-400">
                — {current.author}
              </p>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
