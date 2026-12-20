"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  FileText,
  Github,
  IdCard,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { profile, type SocialLink } from "@/data/profile";
import { LinkPreview } from "@/components/ui/LinkPreview";

const FootballBanner = dynamic(
  () =>
    import("@/components/football/FootballBanner").then(
      (mod) => mod.FootballBanner
    ),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="h-40 w-full rounded-xl border border-zinc-200 bg-zinc-100 sm:h-48 dark:border-zinc-800/80 dark:bg-neutral-950"
      />
    ),
  }
);

const LanyardOverlay = dynamic(
  () =>
    import("@/components/ui/LanyardOverlay").then((mod) => mod.LanyardOverlay),
  { ssr: false }
);

function SocialIcon({ icon }: { icon: SocialLink["icon"] }) {
  switch (icon) {
    case "github":
      return <Github className="h-4 w-4" />;
    case "linkedin":
      return <Linkedin className="h-4 w-4" />;
    case "twitter":
      return (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="h-4 w-4"
          fill="currentColor"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "mail":
      return <Mail className="h-4 w-4" />;
  }
}

function VerifiedBadge() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-label="Verified"
      className="h-5 w-5 shrink-0 text-sky-500"
      fill="currentColor"
    >
      <path d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z" />
    </svg>
  );
}

const LANYARD_SEEN_KEY = "hrsh_lanyard_seen";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const [lanyardOpen, setLanyardOpen] = useState(false);
  const [hasSeenLanyard, setHasSeenLanyard] = useState(true);
  const [timeString, setTimeString] = useState<string>("");

  useEffect(() => {
    try {
      if (window.localStorage.getItem(LANYARD_SEEN_KEY) !== "1") {
        setHasSeenLanyard(false);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const openLanyard = () => {
    setLanyardOpen(true);
    if (!hasSeenLanyard) {
      setHasSeenLanyard(true);
      try {
        window.localStorage.setItem(LANYARD_SEEN_KEY, "1");
      } catch {
        // Ignore storage access errors
      }
    }
  };

  const attractClick = !hasSeenLanyard && !shouldReduceMotion;

  useEffect(() => {
    const updateClock = () => {
      setTimeString(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <motion.section
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="pt-4 pb-10 sm:pt-5 sm:pb-10"
    >
      {/* Cover Banner — Interactive Pixel Football */}
      <FootballBanner />

      {/* Avatar Row + Live Clock */}
      <div className="relative z-10 flex items-end justify-between px-1">
        <div className="flex items-end gap-2.5 sm:gap-3">
          <div className="relative -mt-12 shrink-0 sm:-mt-14">
            <button
              type="button"
              onClick={openLanyard}
              aria-label="Open 3D developer ID card"
              title="Open 3D developer ID card"
              className={`group relative flex h-24 w-24 cursor-pointer items-center justify-center overflow-hidden rounded-full border-4 border-zinc-50 bg-zinc-100 shadow-lg ring-2 transition-all duration-300 hover:scale-[1.03] hover:rotate-2 hover:ring-emerald-500/40 active:scale-95 sm:h-28 sm:w-28 dark:border-zinc-950 dark:bg-zinc-900 ${
                attractClick
                  ? "ring-emerald-500/45 shadow-[0_0_20px_-4px_rgba(16,185,129,0.45)]"
                  : "ring-transparent"
              }`}
            >
              {profile.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt={profile.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-zinc-200 via-zinc-100 to-white font-mono text-2xl font-bold tracking-tight text-zinc-900 transition-colors sm:text-3xl dark:from-zinc-800 dark:via-zinc-900 dark:to-zinc-950 dark:text-zinc-100">
                  {initials}
                </div>
              )}
            </button>

            {/* Corner ID badge (visible on all screen sizes) */}
            <button
              type="button"
              onClick={openLanyard}
              aria-label="Open 3D ID card"
              className="absolute right-0 bottom-0 flex cursor-pointer items-center gap-1 rounded-full border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-zinc-700 shadow-sm transition-transform hover:scale-105 active:scale-95 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
            >
              {attractClick && (
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              )}
              <IdCard className="h-3 w-3 text-emerald-500" />
              <span>ID</span>
            </button>
          </div>

          {/* Curved Arrow + clickable "3D dev pass" hint (desktop/tablet) */}
          <button
            type="button"
            onClick={openLanyard}
            className="group mb-2 hidden cursor-pointer items-center gap-1.5 whitespace-nowrap text-zinc-500 transition-colors hover:text-zinc-900 sm:flex dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            <svg
              viewBox="0 0 36 20"
              className="h-4 w-7 shrink-0 text-zinc-400 transition-transform duration-200 group-hover:-translate-x-0.5 dark:text-zinc-500"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M34 14C24 14 14 12 4 6" />
              <path d="M9 4L3 6l3 5" />
            </svg>
            <span className="whitespace-nowrap rounded-full border border-zinc-200/80 bg-zinc-100/80 px-2 py-0.5 font-mono text-[11px] font-medium tracking-tight text-zinc-600 transition-colors group-hover:border-emerald-500/40 group-hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:group-hover:text-zinc-100">
              3D dev pass
            </span>
          </button>
        </div>

        {/* Live Local Time */}
        <div className="mb-2 flex shrink-0 flex-col items-end gap-1">
          <div className="flex items-center gap-1.5 whitespace-nowrap font-mono text-xs text-zinc-600 dark:text-zinc-400">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-zinc-400 dark:text-zinc-500" />
            <span>{timeString || "--:--:--"}</span>
            <span className="text-zinc-400 dark:text-zinc-600">·</span>
            <span className="text-zinc-500">local time</span>
          </div>
          <span className="h-0.5 w-3 rounded-full bg-zinc-300 dark:bg-zinc-700" />
        </div>
      </div>

      {/* Name + Verified Badge + Role */}
      <div className="mt-5">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
            {profile.name}
          </h1>
          <VerifiedBadge />
        </div>
        <p className="mt-0.5 text-sm text-zinc-600 sm:text-base dark:text-zinc-400">
          {profile.role}
        </p>
      </div>

      {/* Pill Action Buttons */}
      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        <Link
          href="/resume"
          className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-50 transition-colors hover:bg-zinc-800 sm:text-sm dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
        >
          <FileText className="h-3.5 w-3.5" />
          <span>Resume</span>
        </Link>

        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            document
              .getElementById("contact")
              ?.scrollIntoView({ behavior: "smooth", block: "center" });
          }}
          className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-100 sm:text-sm dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
        >
          <MessageCircle className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
          <span>Let&apos;s Talk</span>
        </a>
      </div>

      {/* Bio Paragraph + More about me */}
      <div className="mt-6 max-w-2xl space-y-3">
        <p className="text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
          {profile.tagline}
        </p>

        <a
          href="#about"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-800 transition-colors hover:text-zinc-950 dark:text-zinc-200 dark:hover:text-white"
        >
          <span>More about me</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Icon-only Social & Quick Links Row */}
      <div className="mt-6 flex items-center gap-4">
        {profile.socials.map((social) => (
          <LinkPreview
            key={social.label}
            kind={social.icon}
            imageSrc={social.previewImage}
          >
            <a
              href={social.href}
              target={social.icon === "mail" ? undefined : "_blank"}
              rel={social.icon === "mail" ? undefined : "noopener noreferrer"}
              aria-label={social.label}
              className="text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              <SocialIcon icon={social.icon} />
            </a>
          </LinkPreview>
        ))}
        <LinkPreview kind="resume">
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Resume"
            className="text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            <FileText className="h-4 w-4" />
          </a>
        </LinkPreview>
      </div>

      <LanyardOverlay
        open={lanyardOpen}
        onClose={() => setLanyardOpen(false)}
      />
    </motion.section>
  );
}
