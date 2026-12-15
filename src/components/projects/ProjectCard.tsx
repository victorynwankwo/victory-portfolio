import { ArrowUpRight, Expand } from "lucide-react";
import { motion } from "motion/react";
import { projectAccentStyles, type ProjectItem } from "../../data/projects";
import { BentoSpotlightCard } from "../motion/BentoSpotlightCard";
import { ParallaxLayer } from "../motion/ParallaxLayer";

type ProjectCardProps = {
  project: ProjectItem;
  index: number;
  isHeroSpan: boolean;
  onInspect: (project: ProjectItem) => void;
};

export function ProjectCard({
  project,
  index,
  isHeroSpan,
  onInspect,
}: ProjectCardProps) {
  const style = projectAccentStyles[project.accent];
  const spanClass = isHeroSpan ? "lg:col-span-3" : "lg:col-span-2";
  const depthOffset = index % 2 === 0 ? 16 : 30;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{
        duration: 0.35,
        delay: index * 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={spanClass}
    >
      <ParallaxLayer className="h-full" offset={depthOffset}>
        <BentoSpotlightCard
          className="flex h-full flex-col"
          spotlightColor={style.spotlight}
          maxTilt={5}
        >
          <article className="flex h-full flex-col">
            <div
              className={`relative w-full overflow-hidden border-b border-white/10 bg-[#0b0f1b] ${
                isHeroSpan ? "h-56 sm:h-64" : "h-48"
              }`}
            >
              <img
                className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                alt={`${project.title} project preview`}
                src={project.image}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070911]/70 via-transparent to-transparent"
              />

              <button
                type="button"
                onClick={() => onInspect(project)}
                aria-label={`Inspect ${project.title} details`}
                className="glass-pill absolute bottom-3 right-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs text-white opacity-95 transition hover:scale-105"
              >
                <Expand className="h-3 w-3" aria-hidden="true" />
                Details
              </button>
            </div>

          <div className="flex flex-grow flex-col p-6">
            <h3 className="font-headline-lg text-xl font-bold text-white">
              {project.title}
            </h3>
            <p className="mt-2.5 flex-grow text-sm leading-relaxed text-on-surface-variant">
              {project.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-label-caps text-[11px] text-text-muted"
                  key={tag}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => onInspect(project)}
                className="cursor-pointer font-button-text text-xs font-medium text-on-surface-variant transition hover:text-white"
              >
                Read more
              </button>
              <a
                className="inline-flex items-center gap-1 font-button-text text-sm font-semibold text-cyan-300 transition hover:text-white"
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </BentoSpotlightCard>
      </ParallaxLayer>
    </motion.div>
  );
}
