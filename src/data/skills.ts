export type SkillCategory =
  | "Backend"
  | "Frontend"
  | "Automation"
  | "Tooling";

export type SkillItem = {
  name: string;
  category: SkillCategory;
  accent: string;
};

export const skillCategories: ("All" | SkillCategory)[] = [
  "All",
  "Backend",
  "Frontend",
  "Automation",
  "Tooling",
];

export const skills: SkillItem[] = [
  { name: "Node.js", category: "Backend", accent: "#34d399" },
  { name: "TypeScript", category: "Backend", accent: "#38bdf8" },
  { name: "Python", category: "Backend", accent: "#fbbf24" },
  { name: "Express", category: "Backend", accent: "#a78bfa" },
  { name: "PostgreSQL", category: "Backend", accent: "#60a5fa" },
  { name: "MongoDB", category: "Backend", accent: "#34d399" },
  { name: "ReactJS", category: "Frontend", accent: "#38bdf8" },
  { name: "Tailwind CSS", category: "Frontend", accent: "#22d3ee" },
  { name: "JavaScript (ES6+)", category: "Frontend", accent: "#fbbf24" },
  { name: "Figma/Design", category: "Frontend", accent: "#f472b6" },
  { name: "n8n", category: "Automation", accent: "#fb7185" },
  { name: "Git & GitHub", category: "Tooling", accent: "#e2e8f0" },
  { name: "Webpack/Vite", category: "Tooling", accent: "#a78bfa" },
];
