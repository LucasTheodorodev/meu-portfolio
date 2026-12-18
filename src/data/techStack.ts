import {
  FaCss3Alt,
  FaGitAlt,
  FaHtml5,
  FaJs,
  FaNodeJs,
  FaReact,
} from "react-icons/fa";
import { SiNextdotjs, SiPostgresql, SiTypescript } from "react-icons/si";
import { SiBootstrap } from "react-icons/si";
import type { Tech } from "../types/tech";

// Liste só o que você consegue explicar em uma entrevista
export const techStack: Tech[] = [
  { name: "HTML5", icon: FaHtml5, color: "#e34f26" },
  { name: "CSS3", icon: FaCss3Alt, color: "#1572b6" },
  { name: "JavaScript", icon: FaJs, color: "#f7df1e" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
  { name: "React", icon: FaReact, color: "#61dafb" },
  // Next.js é preto: usa a cor do texto do tema para aparecer nos dois temas
  { name: "Next.js", icon: SiNextdotjs, color: "var(--color-text)" },
  { name: "Bootstrap", icon: SiBootstrap, color: "#7952b3" },
  { name: "Node.js", icon: FaNodeJs, color: "#5fa04e" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169e1" },
  { name: "Git", icon: FaGitAlt, color: "#f05032" },
];