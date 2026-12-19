import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Github,
  Globe,
} from "lucide-react";
import { projects } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const currentIndex = projects.findIndex((item) => item.slug === slug);
  const project = currentIndex >= 0 ? projects[currentIndex] : undefined;
  if (!project) notFound();

  const prevProject =
    currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  const isCompleted = project.status
    ? project.status === "Completed"
    : project.statusColor === "emerald";
  const statusLabel =
    project.status ?? (isCompleted ? "Completed" : "Under Development");
  const statusDotClass = isCompleted ? "bg-emerald-500" : "bg-amber-400";
  const statusPillClass = isCompleted
    ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
    : "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300";

  const backdropImage = project.hoverImage || project.image;

  return (
    <div className="py-14 sm:py-16">
      <Link
        href="/projects"
        className="mb-8 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to projects</span>
      </Link>

      {/* Header */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
          <span>{project.category ?? "Project"}</span>
          <span>•</span>
          <span className="font-mono">{project.year}</span>
          <span>•</span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${statusPillClass}`}
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${statusDotClass}`}
            />
            {statusLabel}
          </span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
          {project.title}
        </h1>
        <p className="text-base text-zinc-700 sm:text-lg dark:text-zinc-300">
          {project.tagline}
        </p>

        {/* Action Pills */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-50 transition-colors hover:bg-zinc-800 sm:text-sm dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-100 sm:text-sm dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
            >
              <Github className="h-3.5 w-3.5" />
              <span>Source Code</span>
            </a>
          )}
        </div>
      </header>

      {/* Framed Project Showcase */}
      {project.image && (
        <div className="relative mt-8 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 p-3 sm:p-5 dark:border-zinc-800/80 dark:bg-zinc-950">
          {backdropImage && (
            <>
              <img
                src={backdropImage}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-80 blur-xl dark:opacity-65"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-black/15"
              />
            </>
          )}

          <div className="relative z-10 aspect-video w-full overflow-hidden rounded-xl border border-white/25 bg-zinc-950 shadow-2xl ring-1 ring-black/10">
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      )}

      {/* Overview & Metadata Bento */}
      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200 bg-white/80 p-6 md:col-span-2 dark:border-zinc-800/80 dark:bg-zinc-900/20">
          <h2 className="mb-3 font-mono text-xs uppercase tracking-widest text-zinc-500">
            Overview
          </h2>
          <p className="text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            {project.description}
          </p>

          {project.highlights && project.highlights.length > 0 && (
            <div className="mt-6 border-t border-zinc-200/80 pt-5 dark:border-zinc-800/60">
              <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-zinc-500">
                Key Highlights
              </h3>
              <ul className="space-y-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {project.highlights.map((item, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <aside className="flex flex-col justify-between gap-5 rounded-2xl border border-zinc-200 bg-white/80 p-6 dark:border-zinc-800/80 dark:bg-zinc-900/20">
          <div>
            <h2 className="mb-4 font-mono text-xs uppercase tracking-widest text-zinc-500">
              Project Info
            </h2>
            <dl className="space-y-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-zinc-500">Status</dt>
                <dd className="inline-flex items-center gap-1.5 font-medium text-zinc-900 dark:text-zinc-100">
                  <span className={`h-1.5 w-1.5 rounded-full ${statusDotClass}`} />
                  {statusLabel}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-zinc-500">Year</dt>
                <dd className="font-mono font-medium text-zinc-900 dark:text-zinc-100">
                  {project.year}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-zinc-500">Category</dt>
                <dd className="font-medium text-zinc-900 dark:text-zinc-100">
                  {project.category ?? "Project"}
                </dd>
              </div>
            </dl>
          </div>

          <div className="border-t border-zinc-200/80 pt-4 dark:border-zinc-800/60">
            <h3 className="mb-2.5 font-mono text-[11px] uppercase tracking-widest text-zinc-500">
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Previous / Next Project Navigation */}
      {(prevProject || nextProject) && (
        <nav
          aria-label="Project navigation"
          className="mt-10 grid grid-cols-1 gap-4 border-t border-zinc-200/80 pt-8 sm:grid-cols-2 dark:border-zinc-800/60"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white/80 p-4 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800/80 dark:bg-zinc-900/20 dark:hover:border-zinc-700 dark:hover:bg-zinc-900/50"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-0.5" />
                <span>Previous</span>
              </span>
              <span className="mt-1.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {prevProject.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex flex-col items-end justify-between rounded-2xl border border-zinc-200 bg-white/80 p-4 text-right transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800/80 dark:bg-zinc-900/20 dark:hover:border-zinc-700 dark:hover:bg-zinc-900/50"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                <span>Next</span>
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="mt-1.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {nextProject.title}
              </span>
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}
