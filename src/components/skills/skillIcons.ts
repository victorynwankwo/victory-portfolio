import type { IconType } from "react-icons";
import {
  SiExpress,
  SiFigma,
  SiGithub,
  SiJavascript,
  SiMongodb,
  SiN8N,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";

export const skillIcons: Record<string, IconType> = {
  ReactJS: SiReact,
  "Tailwind CSS": SiTailwindcss,
  "JavaScript (ES6+)": SiJavascript,
  "Git & GitHub": SiGithub,
  "Figma/Design": SiFigma,
  "Webpack/Vite": SiVite,
  "Node.js": SiNodedotjs,
  TypeScript: SiTypescript,
  Python: SiPython,
  Express: SiExpress,
  MongoDB: SiMongodb,
  PostgreSQL: SiPostgresql,
  n8n: SiN8N,
};
