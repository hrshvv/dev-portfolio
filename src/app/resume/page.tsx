import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Download, FileText } from "lucide-react";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume and curriculum vitae of ${profile.name} — ${profile.role}.`,
};

export default function ResumePage() {
  return (
    <div className="py-14 sm:py-16">
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back home</span>
      </Link>

      <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            Curriculum Vitae
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
            Resume
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            {profile.name} · {profile.role}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={profile.resumeDownloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-50 transition-colors hover:bg-zinc-800 sm:text-sm dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download PDF</span>
          </a>

          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-100 sm:text-sm dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
          >
            <span>Open in Drive</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
          </a>
        </div>
      </div>

      {/* Framed Resume Viewer */}
      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white/80 shadow-sm dark:border-zinc-800/80 dark:bg-zinc-900/30">
        <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-800/80">
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-600 dark:text-zinc-400">
            <FileText className="h-3.5 w-3.5 text-zinc-500" />
            <span>{profile.name.replace(/\s+/g, "_")}_Resume.pdf</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          </div>
        </div>

        <div className="relative h-[75vh] min-h-135 w-full bg-zinc-100 dark:bg-zinc-950">
          <iframe
            src={profile.resumeEmbedUrl}
            title={`${profile.name} Resume`}
            allow="autoplay"
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
