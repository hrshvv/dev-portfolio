import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { MotionSection } from "@/components/ui/MotionSection";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Projects() {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 2);

  return (
    <MotionSection id="projects" className="border-t border-zinc-200/80 py-16 dark:border-zinc-800/60">
      <div className="flex items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Featured"
          title="Projects"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {projects.length > featuredProjects.length && (
        <div className="mt-6">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 font-mono text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-white"
          >
            <span>See more projects</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}
    </MotionSection>
  );
}
