import { techStack } from "@/data/skills";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Skills() {
  return (
    <MotionSection id="skills" className="border-t border-zinc-200/80 py-14 dark:border-zinc-800/60">
      <SectionHeading eyebrow="Technologies" title="Tech Stack" />

      <div className="flex flex-wrap gap-2.5">
        {techStack.map((tech) => {
          const iconUrl = tech.color
            ? `https://cdn.simpleicons.org/${tech.slug}/${tech.color}`
            : `https://cdn.simpleicons.org/${tech.slug}`;
          const isWhiteIcon = tech.color?.toUpperCase() === "FFFFFF";

          return (
            <div
              key={tech.name}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white/80 px-3.5 py-2 text-sm font-medium text-zinc-800 transition-all duration-150 hover:-translate-y-0.5 hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-800/90 dark:bg-zinc-900/60 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-white"
            >
              <img
                src={iconUrl}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className={`h-4 w-4 shrink-0 object-contain ${
                  isWhiteIcon ? "invert dark:invert-0" : ""
                }`}
              />
              <span>{tech.name}</span>
            </div>
          );
        })}
      </div>
    </MotionSection>
  );
}
