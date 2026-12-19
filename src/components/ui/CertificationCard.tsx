"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Award, Maximize2, X } from "lucide-react";
import type { Certification } from "@/data/certifications";

interface CertificationCardProps {
  cert: Certification;
}

export function CertificationCard({ cert }: CertificationCardProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const canPreview = Boolean(cert.image);

  return (
    <>
      <div
        role={canPreview ? "button" : undefined}
        tabIndex={canPreview ? 0 : undefined}
        onClick={() => canPreview && setOpen(true)}
        onKeyDown={(e) => {
          if (canPreview && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            setOpen(true);
          }
        }}
        aria-label={canPreview ? `View ${cert.title} certificate` : undefined}
        className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white/80 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800/80 dark:bg-zinc-900/20 dark:hover:border-zinc-700 dark:hover:bg-zinc-900/40 ${
          canPreview ? "cursor-pointer" : ""
        }`}
      >
        {cert.image && (
          <div className="relative aspect-4/3 w-full overflow-hidden border-b border-zinc-200 bg-zinc-100 dark:border-zinc-800/70 dark:bg-zinc-950">
            <Image
              src={cert.image}
              alt={cert.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-2.5 bottom-2.5 flex items-center gap-1 rounded-full border border-white/20 bg-black/65 px-2.5 py-1 font-mono text-[10px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100"
            >
              <Maximize2 className="h-3 w-3" />
              <span>View</span>
            </span>
          </div>
        )}

        <div className="flex flex-1 flex-col justify-between p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-100 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300">
                <Award className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {cert.title}
                </h3>
                <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                  {cert.issuer}
                </p>
              </div>
            </div>

            {cert.credentialUrl && (
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`Verify ${cert.title}`}
                className="rounded-md p-1 text-zinc-500 transition-colors hover:bg-zinc-200 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              >
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-zinc-500">
            <span>{cert.date}</span>
            {cert.credentialId && <span>ID: {cert.credentialId}</span>}
          </div>
        </div>
      </div>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {open && cert.image && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setOpen(false)}
                role="dialog"
                aria-modal="true"
                aria-label={`${cert.title} certificate preview`}
                data-lenis-prevent
                className="fixed inset-0 z-9999 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97, y: 4 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
                >
                  <div className="flex items-center justify-between gap-4 border-b border-zinc-200 px-4 py-3 sm:px-5 dark:border-zinc-800">
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold text-zinc-900 sm:text-base dark:text-zinc-100">
                        {cert.title}
                      </h3>
                      <p className="truncate font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        {cert.issuer} · {cert.date}
                        {cert.credentialId ? ` · ID: ${cert.credentialId}` : ""}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-100 px-2.5 py-1.5 font-mono text-xs font-medium text-zinc-800 transition-colors hover:bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                        >
                          <span>Verify</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setOpen(false)}
                        aria-label="Close certificate preview"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 text-zinc-600 transition-colors hover:bg-zinc-200 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-1 items-center justify-center overflow-auto bg-zinc-100 p-3 sm:p-5 dark:bg-zinc-950">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="max-h-[75vh] w-auto max-w-full rounded-lg object-contain shadow-md"
                    />
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
