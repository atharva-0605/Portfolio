import { SectionHeader } from "@/components/ui/section-header";
import { TwoWayReveal } from "@/components/interactive/reveal-on-scroll";
import { ProjectShowcaseCard } from "@/components/projects/project-showcase-card";
import { PROJECTS } from "@/data/projects";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-24 overflow-x-clip border-t border-border/70 bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="container-page space-y-10">
        <TwoWayReveal variant="fade-up" className="max-w-2xl">
          <div id="projects-heading">
            <SectionHeader
              eyebrow="Selected Work"
              title="Applied AI & full-stack systems."
              description="Four shipped platforms across document intelligence, data analytics, computer vision, and industrial workflows — each with live demos, source code, and architecture case studies."
            />
          </div>
        </TwoWayReveal>

        <div className="space-y-8 lg:space-y-12">
          {PROJECTS.map((project, index) => (
            <TwoWayReveal
              key={project.slug}
              variant="fade-up"
              y={26}
              start="top 92%"
              end="top 66%"
            >
              <ProjectShowcaseCard project={project} index={index} />
            </TwoWayReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
