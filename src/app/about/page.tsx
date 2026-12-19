import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  MapPin,
  Sparkles,
  Terminal,
} from "lucide-react";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "About",
  description: `About ${profile.name} — ${profile.role}.`,
};

const TOPICS = [
  "System Design",
  "Backend APIs",
  "Next.js",
  "AI Agents & RAG",
  "Databases",
  "Caching & Redis",
  "Full-Stack Craft",
  "Football & Music",
];

export default function AboutPage() {
  return (
    <div className="py-14 sm:py-16">
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back home</span>
      </Link>

      {/* Editorial Heading */}
      <div className="mb-8 space-y-2">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          01 / Story
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
          Hi, I&apos;m {profile.name}.
        </h1>
      </div>

      {/* Terminal-style Bio Card */}
      <section className="overflow-hidden rounded-2xl border border-zinc-200 bg-white/80 dark:border-zinc-800/80 dark:bg-zinc-900/20">
        <div className="flex items-center justify-between border-b border-zinc-200/80 bg-zinc-100/70 px-4 py-2.5 dark:border-zinc-800/80 dark:bg-zinc-900/50">
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
            <Terminal className="h-3.5 w-3.5" />
            <span>~/about/{profile.brand}.md</span>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
            {profile.availability}
          </span>
        </div>

        <div className="space-y-4 p-6">
          <p className="text-lg font-semibold leading-snug tracking-tight text-zinc-950 sm:text-xl dark:text-zinc-50">
            &ldquo;{profile.headline}&rdquo;
          </p>
          <div className="space-y-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            {profile.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Asymmetric Bento Grid */}
      <section className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-5">
        {/* Left (3 cols): Engineering Manifesto */}
        <div className="rounded-2xl border border-zinc-200 bg-white/80 p-6 md:col-span-3 dark:border-zinc-800/80 dark:bg-zinc-900/20">
          <div className="mb-5 flex items-center gap-2">
            <Compass className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              How I Build
            </h2>
          </div>

          <div className="divide-y divide-zinc-200/80 dark:divide-zinc-800/60">
            {profile.pillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="flex gap-4 py-3.5 first:pt-0 last:pb-0"
              >
                <span className="font-mono text-xs font-semibold text-zinc-400 dark:text-zinc-600">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right (2 cols): Snapshot & Currently */}
        <div className="flex flex-col justify-between gap-5 md:col-span-2">
          {/* Quick Snapshot */}
          <div className="rounded-2xl border border-zinc-200 bg-white/80 p-5 dark:border-zinc-800/80 dark:bg-zinc-900/20">
            <div className="mb-3 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
              <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                Snapshot
              </h2>
            </div>

            <dl className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-zinc-500">Role</dt>
                <dd className="font-medium text-zinc-900 dark:text-zinc-100">
                  {profile.role}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-zinc-500">Based in</dt>
                <dd className="inline-flex items-center gap-1 font-medium text-zinc-900 dark:text-zinc-100">
                  <MapPin className="h-3 w-3 text-zinc-400" />
                  {profile.location}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-zinc-500">Exploring</dt>
                <dd className="font-medium text-zinc-900 dark:text-zinc-100">
                  AI Agents &amp; Systems
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-zinc-500">Fuel</dt>
                <dd className="font-medium text-zinc-900 dark:text-zinc-100">
                  Music ♫ &amp; Coffee ☕
                </dd>
              </div>
            </dl>
          </div>

          {/* Ask Me About */}
          <div className="rounded-2xl border border-zinc-200 bg-white/80 p-5 dark:border-zinc-800/80 dark:bg-zinc-900/20">
            <h2 className="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              Ask Me About
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {TOPICS.map((topic) => (
                <span
                  key={topic}
                  className="rounded-lg border border-zinc-200 bg-zinc-100/80 px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-zinc-200 bg-white/80 p-6 sm:flex-row sm:items-center dark:border-zinc-800/80 dark:bg-zinc-900/20">
        <div>
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Want to build something together?
          </p>
          <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
            Always happy to chat about engineering, products, or new roles.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/resume"
            className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
          >
            <span>View Resume</span>
          </Link>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-50 transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
          >
            <span>Say hello</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
