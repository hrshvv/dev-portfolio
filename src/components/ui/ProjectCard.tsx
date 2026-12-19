"use client";

import Link from "next/link";
import { ChevronRight, Globe } from "lucide-react";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const isCompleted = project.status
    ? project.status === "Completed"
    : project.statusColor === "emerald";
  const statusLabel =
    project.status ?? (isCompleted ? "Completed" : "Under Development");
  const statusDotClass = isCompleted ? "bg-emerald-500" : "bg-amber-400";

  return (
    <article className="group flex flex-col">
      {/* Top Preview Frame */}
      <Link
        href={`/projects/${project.slug}`}
        className="relative mb-3.5 block w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 p-4 transition-colors duration-300 group-hover:border-zinc-300 dark:border-zinc-800/90 dark:bg-zinc-950 dark:group-hover:border-zinc-700"
      >
        {/* Rest state: diagonal striped pattern */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(-45deg,rgba(0,0,0,0.035)_0,rgba(0,0,0,0.035)_1px,transparent_1px,transparent_8px)] transition-opacity duration-500 group-hover:opacity-0 dark:bg-[repeating-linear-gradient(-45deg,rgba(255,255,255,0.04)_0,rgba(255,255,255,0.04)_1px,transparent_1px,transparent_8px)]"
        />

        {/* Hover state: custom hoverImage (or blurred project image / gradient fallback) */}
        {project.hoverImage ? (
          <>
            <img
              src={project.hoverImage}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-100"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-black/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          </>
        ) : project.image ? (
          <>
            <img
              src={project.image}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-0 blur-2xl saturate-150 transition-opacity duration-500 group-hover:opacity-95"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-black/15 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          </>
        ) : (
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 bg-linear-to-br opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${
              isCompleted
                ? "from-emerald-500/40 via-teal-500/25 to-sky-500/40"
                : "from-sky-500/40 via-indigo-500/25 to-amber-500/40"
            }`}
          />
        )}

        {/* Inner Screenshot / Mockup: offset bottom-right at rest, centered on hover */}
        <div className="relative z-10 aspect-video w-full translate-x-5 translate-y-5 scale-105 overflow-hidden rounded-xl border border-zinc-300/80 bg-white shadow-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0 group-hover:scale-100 group-hover:border-white/40 group-hover:ring-4 group-hover:ring-white/20 group-hover:shadow-2xl dark:border-white/15 dark:bg-zinc-900">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col justify-between p-3">
              <div className="flex items-center justify-between border-b border-zinc-200 pb-2 dark:border-zinc-800/80">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  <span className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  <span className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                </div>
                <span className="rounded bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                  {project.year}
                </span>
              </div>
              <div className="my-auto px-1 text-center">
                <p className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                  {project.tagline}
                </p>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="h-4 rounded bg-zinc-100 dark:bg-zinc-800/70" />
                <div className="h-4 rounded bg-zinc-100 dark:bg-zinc-800/70" />
                <div className="h-4 rounded bg-zinc-100 dark:bg-zinc-800/70" />
              </div>
            </div>
          )}
        </div>
      </Link>

      {/* Below Card: Title + Status Dot + Links */}
      <div className="flex items-center justify-between gap-2 px-0.5">
        <div className="flex min-w-0 items-center gap-2">
          <span
            tabIndex={0}
            aria-label={statusLabel}
            className="group/status relative inline-flex shrink-0 cursor-default items-center justify-center focus:outline-none"
          >
            <span
              aria-hidden="true"
              className={`h-2.5 w-2.5 rounded-full ${statusDotClass}`}
            />
            <span
              role="tooltip"
              className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-md border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-800 opacity-0 shadow-md transition-opacity duration-150 group-hover/status:opacity-100 group-focus-within/status:opacity-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
            >
              {statusLabel}
            </span>
          </span>

          <Link
            href={`/projects/${project.slug}`}
            className="truncate text-base font-semibold text-zinc-900 transition-colors group-hover:text-sky-600 dark:text-zinc-100 dark:group-hover:text-sky-400"
          >
            {project.title}
          </Link>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live site`}
              title="Live Demo"
              className="rounded-md p-1 text-zinc-500 transition-colors hover:bg-zinc-200 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            >
              <Globe className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* One-line Tagline + Chevron */}
      <Link
        href={`/projects/${project.slug}`}
        className="mt-0.5 flex items-center gap-1 px-0.5 text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
      >
        <span className="truncate">{project.tagline}</span>
        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 dark:text-zinc-500" />
      </Link>
    </article>
  );
}
