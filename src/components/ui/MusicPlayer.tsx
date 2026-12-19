"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Pause, Play, SkipForward } from "lucide-react";
import type { Track } from "@/data/profile";

interface MusicPlayerProps {
  tracks: Track[];
}

const WAVEFORM_BARS = [
  10, 16, 8, 20, 14, 24, 12, 18, 26, 10, 16, 22, 12, 26, 14, 18, 10, 22, 16, 12,
];

export function MusicPlayer({ tracks }: MusicPlayerProps) {
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const isPlayingRef = useRef(false);

  const currentTrack = tracks[trackIndex] ?? {
    title: "End of Beginning",
    artist: "Djo",
  };

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack.src) return;

    audio.load();
    if (isPlayingRef.current) {
      audio.play().catch(() => {
        // Keep visual playback responsive even if autoplay is blocked
      });
    }
  }, [trackIndex, currentTrack.src]);

  useEffect(() => {
    if (!isPlaying || currentTrack.src) return;

    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isPlaying, currentTrack.src]);

  function handleTogglePlay() {
    const audio = audioRef.current;
    const nextPlaying = !isPlaying;
    setIsPlaying(nextPlaying);

    if (!audio || !currentTrack.src) return;

    if (nextPlaying) {
      audio.play().catch(() => {
        // Keep visual playback responsive if browser blocks playback
      });
    } else {
      audio.pause();
    }
  }

  function handleNext() {
    if (tracks.length === 0) return;
    setElapsedSeconds(0);
    setTrackIndex((prev) => (prev + 1) % tracks.length);
  }

  const layoutTransition = {
    layout: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const },
  };

  return (
    <motion.div
      layout
      transition={layoutTransition}
      className={`flex justify-between gap-4 overflow-hidden rounded-2xl border border-zinc-200 bg-white/80 px-6 py-5 sm:flex-row sm:items-center sm:py-6 dark:border-zinc-800/80 dark:bg-zinc-900/20 ${
        isPlaying ? "flex-col items-stretch" : "flex-row items-center"
      }`}
    >
      {currentTrack.src && (
        <audio
          ref={audioRef}
          src={currentTrack.src}
          onTimeUpdate={(e) => {
            setElapsedSeconds(Math.floor(e.currentTarget.currentTime));
          }}
          onEnded={(e) => {
            e.currentTarget.currentTime = 0;
            setIsPlaying(false);
            setElapsedSeconds(0);
          }}
          preload="auto"
        />
      )}

      {/* Left: Glossy Vinyl + Tonearm + Track Metadata */}
      <motion.div
        layout="position"
        transition={layoutTransition}
        className="flex min-w-0 items-center gap-5"
      >
        <div className="relative h-16 w-16 shrink-0">
          {/* Tonearm */}
          <svg
            viewBox="0 0 32 32"
            aria-hidden="true"
            className={`pointer-events-none absolute -top-1 -right-2 z-10 h-8 w-8 origin-[26px_7px] transition-transform duration-500 ease-out ${
              isPlaying ? "rotate-0" : "-rotate-52"
            }`}
            fill="none"
          >
            <circle cx="26" cy="7" r="3" fill="#71717a" />
            <path
              d="M26 7L14 14.5L11 16"
              stroke="#71717a"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="11" cy="16" r="2" fill="#22c55e" />
          </svg>

          {/* Glossy Vinyl Disc */}
          <div
            className={`relative flex h-16 w-16 items-center justify-center rounded-full border border-zinc-700/80 bg-zinc-950 shadow-md ${
              isPlaying ? "animate-spin" : ""
            }`}
            style={{ animationDuration: "4s" }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full"
              style={{
                background:
                  "conic-gradient(from 40deg, rgba(255,255,255,0.2) 0deg, transparent 55deg, rgba(255,255,255,0.14) 180deg, transparent 235deg, rgba(255,255,255,0.2) 360deg)",
              }}
            />
            <div className="absolute inset-1.5 rounded-full border border-zinc-800/80" />
            <div className="absolute inset-3 rounded-full border border-zinc-800/60" />
            <div className="relative flex h-5 w-5 items-center justify-center rounded-full bg-red-600 shadow-inner">
              <div className="h-1 w-1 rounded-full bg-zinc-950" />
            </div>
          </div>
        </div>

        {/* Track Info */}
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span
              className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                isPlaying ? "animate-pulse bg-[#1db954]" : "bg-zinc-500"
              }`}
            />
            <span className="text-xs text-zinc-500 dark:text-zinc-400">Favorite</span>
          </div>
          <p className="truncate text-base font-semibold text-zinc-900 dark:text-zinc-100">
            {currentTrack.title}
          </p>
          <p className="truncate text-sm text-zinc-600 dark:text-zinc-400">
            {currentTrack.artist}
          </p>
        </div>
      </motion.div>

      {/* Right: Smooth Single-Layer Expanding Pill + Next Button */}
      <motion.div
        layout
        transition={layoutTransition}
        className={`flex items-center gap-2.5 sm:w-auto sm:shrink-0 ${
          isPlaying ? "w-full" : "shrink-0"
        }`}
      >
        <motion.div
          layout
          transition={layoutTransition}
          className={`group relative ${isPlaying ? "flex-1 sm:flex-initial" : ""}`}
        >
          {!isPlaying && (
            <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-800 opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
              Play
            </span>
          )}

          <motion.div
            layout
            transition={layoutTransition}
            className={`flex h-10 items-center overflow-hidden rounded-full bg-[#1db954] pl-1 text-white shadow-sm transition-[padding,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#1ed760] ${
              isPlaying ? "w-full pr-3.5 sm:w-auto" : "pr-1"
            }`}
          >
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? "Pause track" : "Play track"}
              className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                isPlaying
                  ? "border-white/35 bg-white/10 hover:bg-white/20"
                  : "border-transparent bg-transparent"
              }`}
            >
              <Play
                className={`absolute ml-0.5 h-4 w-4 fill-current transition-all duration-200 ${
                  isPlaying
                    ? "scale-50 opacity-0"
                    : "scale-100 opacity-100"
                }`}
              />
              <Pause
                className={`absolute h-3.5 w-3.5 fill-current transition-all duration-200 ${
                  isPlaying
                    ? "scale-100 opacity-100"
                    : "scale-50 opacity-0"
                }`}
              />
            </button>

            <div
              className={`grid flex-1 transition-[grid-template-columns,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:flex-initial ${
                isPlaying
                  ? "grid-cols-[1fr] opacity-100"
                  : "grid-cols-[0fr] opacity-0"
              }`}
            >
              <div className="flex items-center justify-between gap-2.5 overflow-hidden sm:justify-start sm:gap-3">
                <div
                  aria-hidden="true"
                  className="flex h-7 flex-1 items-center justify-evenly gap-0.5 pl-2 sm:flex-initial sm:justify-start sm:gap-0.75 sm:pl-2.5"
                >
                  {WAVEFORM_BARS.map((height, idx) => (
                    <span
                      key={idx}
                      className="w-[2.5px] shrink-0 animate-pulse rounded-full bg-white/95"
                      style={{
                        height: `${height}px`,
                        animationDelay: `${(idx % 5) * 120}ms`,
                        animationDuration: "900ms",
                      }}
                    />
                  ))}
                </div>

                <span className="min-w-[2ch] shrink-0 font-mono text-xs font-semibold tabular-nums">
                  {elapsedSeconds}s
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.button
          layout="position"
          transition={layoutTransition}
          type="button"
          onClick={handleNext}
          aria-label="Next track"
          title="Next track"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-zinc-100 text-zinc-700 transition-colors duration-200 hover:border-zinc-300 hover:bg-zinc-200 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-white"
        >
          <SkipForward className="h-4 w-4" />
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
