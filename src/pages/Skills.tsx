import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SectionHeading } from "../components/SectionHeading";
import { SkillCard } from "../components/skills/SkillCard";
import { SkillsMarquee } from "../components/skills/SkillsMarquee";
import { FilterTabs } from "../components/ui/FilterTabs";
import {
  skillCategories,
  skills,
  type SkillCategory,
} from "../data/skills";

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | SkillCategory
  >("All");

  const filteredSkills =
    selectedCategory === "All"
      ? skills
      : skills.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="scroll-mt-24 py-section-gap">
      <SectionHeading title="Skills" />
      <SkillsMarquee />

      <FilterTabs
        items={skillCategories}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
        layoutId="skills-filter-pill"
        ariaLabel="Filter skills by category"
      />

      <motion.div
        layout
        className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4"
      >
        <AnimatePresence mode="popLayout">
          {filteredSkills.map((skill) => (
            <SkillCard key={skill.name} skill={skill} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
