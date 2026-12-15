import { motion } from "motion/react";
import { SiNodedotjs } from "react-icons/si";
import type { SkillItem } from "../../data/skills";
import { BentoSpotlightCard } from "../motion/BentoSpotlightCard";
import { skillIcons } from "./skillIcons";

export function SkillCard({ skill }: { skill: SkillItem }) {
  const Icon = skillIcons[skill.name] ?? SiNodedotjs;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <BentoSpotlightCard
        className="h-full p-5"
        spotlightColor={`${skill.accent}28`}
        maxTilt={8}
      >
        <div className="flex h-full flex-col justify-between gap-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
            <Icon
              className="h-6 w-6 transition-transform duration-300 group-hover:scale-110"
              style={{ color: skill.accent }}
              aria-hidden="true"
            />
          </div>

          <div>
            <h3 className="font-headline-lg text-base font-semibold text-white">
              {skill.name}
            </h3>
            <p className="mt-0.5 text-xs text-on-surface-variant">
              {skill.category}
            </p>
          </div>
        </div>
      </BentoSpotlightCard>
    </motion.div>
  );
}
