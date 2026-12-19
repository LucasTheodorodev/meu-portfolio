import {
  FaCss3Alt,
  FaGitAlt,
  FaHtml5,
  FaJs,
  FaNodeJs,
  FaReact,
} from "react-icons/fa";
import {
  SiBootstrap,
  SiNextdotjs,
  SiPostgresql,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import type { Tech } from "../types/tech";

// Catálogo único: os projetos escolhem daqui (ex.: tech.react)
export const tech = {
  html: { name: "HTML5", icon: FaHtml5, color: "#e34f26" },
  css: { name: "CSS3", icon: FaCss3Alt, color: "#1572b6" },
  javascript: { name: "JavaScript", icon: FaJs, color: "#f7df1e" },
  typescript: { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
  react: { name: "React", icon: FaReact, color: "#61dafb" },
  nextjs: { name: "Next.js", icon: SiNextdotjs, color: "var(--color-text)" },
  bootstrap: { name: "Bootstrap", icon: SiBootstrap, color: "#7952b3" },
  node: { name: "Node.js", icon: FaNodeJs, color: "#5fa04e" },
  postgres: { name: "PostgreSQL", icon: SiPostgresql, color: "#4169e1" },
  git: { name: "Git", icon: FaGitAlt, color: "#f05032" },
  vite: { name: "Vite", icon: SiVite, color: "#646cff" },
} satisfies Record<string, Tech>;

// Seleção e ordem exibidas na faixa "Minha Stack" da Home
export const techStack: Tech[] = [
  tech.html,
  tech.css,
  tech.javascript,
  tech.typescript,
  tech.react,
  tech.nextjs,
  tech.bootstrap,
  tech.node,
  tech.postgres,
  tech.git,
];