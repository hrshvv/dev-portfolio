import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Users } from "lucide-react";
import { leadershipItems } from "@/data/leadership";

export const metadata: Metadata = {
  title: "Leadership",
  description: "Leadership roles, mentorship, and community contributions.",
};

function renderFormattedHighlight(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong
          key={i}
          className="font-semibold text-zinc-900 dark:text-zinc-100"
        >
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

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
        {leadershipItems.map((item, idx) => (
          <div
            key={`${item.organization}-${item.role}-${idx}`}
            className="rounded-xl border border-zinc-200 bg-white/80 p-6 dark:border-zinc-800/80 dark:bg-zinc-900/30"
          >
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 p-1.5 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
                  {item.logo ? (
                    <img
                      src={item.logo}
                      alt={`${item.organization} logo`}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <Users className="h-5 w-5" />
                  )}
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
                  <span>{renderFormattedHighlight(bullet)}</span>
                </li>
              ))}
            </ul>

            {item.website && (
              <div className="mt-4 pt-1">
                <a
                  href={item.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                >
                  <span>Visit website</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
