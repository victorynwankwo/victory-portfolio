import { Link } from "react-router-dom";
import type { RefObject } from "react";
import { ArrowRight, FolderOpen } from "lucide-react";
import { projects } from "./portfolioData";
import { Reveal } from "../components/Reveal";

export function Projects({
  sectionRef,
}: {
  sectionRef: RefObject<HTMLElement | null>;
}) {
  return (
    <section className="py-section-gap" ref={sectionRef}>
      <div className="mb-stack-lg text-center">
        <h2 className="flex items-center justify-center gap-2 font-headline-lg text-headline-lg">
          <FolderOpen
            className="h-5 w-5 text-primary-container"
            aria-hidden="true"
          />{" "}
          My Projects
        </h2>
        <div className="mx-auto mt-2 h-1 w-16 rounded bg-primary-container" />
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {projects.map((project, index) => (
          <Reveal key={project.title} className="h-full" delay={index * 120}>
            <article className="flex h-full flex-col overflow-hidden rounded-lg border border-border-subtle bg-surface-card transition hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              <div className="h-48 w-full overflow-hidden bg-surface-container-lowest">
                <img
                  className="h-full w-full object-cover opacity-80 transition-opacity hover:opacity-100"
                  alt={`${project.title} project preview`}
                  src={project.image}
                />
              </div>
              <div className="flex flex-grow flex-col p-6">
                <h3 className="mb-2 font-headline-lg-mobile text-headline-lg-mobile">
                  {project.title}
                </h3>
                <p className="mb-4 flex-grow text-sm leading-relaxed text-on-surface-variant">
                  {project.description}
                </p>
                <div className="mb-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      className="rounded bg-[#222] px-2 py-1 font-label-caps text-label-caps text-text-muted"
                      key={tag}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  className="flex items-center gap-1 font-button-text text-button-text text-primary-container hover:text-white"
                  to={project.link ?? "/#contact"}
                  target={project.link ? "_blank" : undefined}
                  rel={project.link ? "noreferrer" : undefined}
                >
                  View Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
