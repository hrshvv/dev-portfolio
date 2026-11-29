import { profile } from "@/data/profile";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <MotionSection id="about" className="border-t border-zinc-200/80 py-16 dark:border-zinc-800/60">
      <SectionHeading eyebrow="02 / About" title="What I Do" />

      <div className="space-y-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
        {profile.aboutParagraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {profile.pillars.map((pillar) => (
          <div
            key={pillar.title}
            className="rounded-xl border border-zinc-200 bg-white/80 p-4 dark:border-zinc-800/80 dark:bg-zinc-900/30"
          >
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {pillar.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              {pillar.description}
            </p>
          </div>
        ))}
      </div>
    </MotionSection>
  );
}
