import Link from "next/link";
import { ArrowRight, ArrowUpRight, Briefcase } from "lucide-react";
import { experiences } from "@/data/experience";
import { Badge } from "@/components/ui/Badge";
import { FormattedText } from "@/components/ui/FormattedText";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  const currentExperience = experiences.slice(0, 1);

  return (
    <MotionSection
      id="experience"
      className="border-t border-zinc-200/80 py-14 dark:border-zinc-800/60"
    >
      <SectionHeading eyebrow="Career" title="Work Experience" />

      <div className="space-y-6">
        {currentExperience.map((exp) => {
          const previewHighlights = exp.highlights.slice(0, 2);
          const previewTech = exp.techStack.slice(0, 5);
          const extraTechCount = exp.techStack.length - previewTech.length;

          return (
            <div
              key={`${exp.company}-${exp.period}`}
              className="rounded-2xl border border-zinc-200 bg-white/80 p-5 sm:p-6 dark:border-zinc-800/80 dark:bg-zinc-900/20"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 p-1.5 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
                    {exp.logo ? (
                      <img
                        src={exp.logo}
                        alt={`${exp.company} logo`}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <Briefcase className="h-5 w-5" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                      {exp.company}
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      {exp.role}
                    </p>
                  </div>
                </div>
                <div className="text-left sm:text-right">
                  <p className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
                    {exp.period}
                  </p>
                  <p className="text-xs text-zinc-500">{exp.location}</p>
                </div>
              </div>

              <ul className="mt-4 space-y-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {previewHighlights.map((item, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" />
                    <span className="line-clamp-2">
                      <FormattedText text={item} />
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap items-center gap-1.5">
                {previewTech.map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
                {extraTechCount > 0 && (
                  <Badge>+{extraTechCount} more</Badge>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/80 pt-4 dark:border-zinc-800/60">
                <Link
                  href="/experience"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
                >
                  <span>See full experience</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                {exp.website && (
                  <a
                    href={exp.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                  >
                    <span>Visit website</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </MotionSection>
  );
}
