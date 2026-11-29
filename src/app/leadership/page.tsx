import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Users } from "lucide-react";
import { leadershipItems } from "@/data/leadership";

export const metadata: Metadata = {
  title: "Leadership",
  description: "Leadership roles, mentorship, and community contributions.",
};

export default function LeadershipPage() {
  return (
    <div className="py-14 sm:py-16">
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back home</span>
      </Link>

      <div className="mb-10 space-y-2">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          Community &amp; Ownership
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
          Leadership
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Initiatives, mentorship, and teams I&apos;ve helped lead.
        </p>
      </div>

      <div className="space-y-6">
        {leadershipItems.map((item) => (
          <div
            key={`${item.organization}-${item.role}`}
            className="rounded-xl border border-zinc-200 bg-white/80 p-6 dark:border-zinc-800/80 dark:bg-zinc-900/30"
          >
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
                  <Users className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                    {item.role}
                  </h2>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    {item.organization}
                  </p>
                </div>
              </div>

              <div className="font-mono text-xs text-zinc-500 sm:text-right">
                <p>{item.period}</p>
                {item.location && <p>{item.location}</p>}
              </div>
            </div>

            <ul className="mt-4 space-y-2 border-t border-zinc-200/80 pt-4 text-sm text-zinc-600 dark:border-zinc-800/60 dark:text-zinc-400">
              {item.highlights.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
