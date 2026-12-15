import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ProjectCard } from "../components/projects/ProjectCard";
import { ProjectModal } from "../components/projects/ProjectModal";
import { SectionHeading } from "../components/SectionHeading";
import { FilterTabs } from "../components/ui/FilterTabs";
import {
  projectCategories,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from "../data/projects";

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section id="work" className="scroll-mt-24 py-section-gap">
      <SectionHeading title="My Projects" />

      <FilterTabs
        items={projectCategories}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
        layoutId="projects-filter-pill"
        ariaLabel="Filter projects by category"
      />

      <motion.div
        layout
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              isHeroSpan={selectedCategory === "All" && index < 2}
              onInspect={setActiveProject}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
