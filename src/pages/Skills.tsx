import type { RefObject } from "react";
import { Reveal } from "../components/Reveal";
import type { IconType } from "react-icons";
import {
  SiExpress,
  SiFigma,
  SiGithub,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";

const skillIcons: Record<string, IconType> = {
  ReactJS: SiReact,
  "Tailwind CSS": SiTailwindcss,
  "JavaScript (ES6+)": SiJavascript,
  "Git & GitHub": SiGithub,
  "Figma/Design": SiFigma,
  "Webpack/Vite": SiVite,
  "Node.js": SiNodedotjs,
  TypeScript: SiTypescript,
  Express: SiExpress,
  MongoDB: SiMongodb,
  PostgreSQL: SiPostgresql,
};

export function Skills({
  sectionRef,
}: {
  sectionRef: RefObject<HTMLElement | null>;
}) {
  return (
    <section className="py-section-gap" ref={sectionRef}>
      <div className="mb-stack-lg text-center">
        <h2 className="font-headline-lg text-headline-lg text-white">Skills</h2>
        <div className="mx-auto mt-2 h-1 w-16 rounded bg-primary-container" />
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {[
          "ReactJS",
          "Tailwind CSS",
          "JavaScript (ES6+)",
          "Git & GitHub",
          "Figma/Design",
          "Webpack/Vite",
          "Node.js",
          "TypeScript",
          "Express",
          "MongoDB",
          "PostgreSQL",
        ].map((skill, index) => (
          <Reveal key={skill} className="h-full" delay={index * 80}>
            <div className="flex h-32 flex-col items-center justify-center gap-4 rounded-lg border border-border-subtle bg-surface-card p-6 text-center transition hover:-translate-y-1 hover:border-white hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              {(() => {
                const SkillIcon = skillIcons[skill];
                return (
                  <SkillIcon
                    className="h-8 w-8 text-white"
                    aria-hidden="true"
                  />
                );
              })()}
              <span className="font-button-text text-button-text">{skill}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
