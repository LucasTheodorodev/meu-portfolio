import type { Project } from "../types/project";

// Para adicionar um projeto novo, basta incluir um item neste array
export const projects: Project[] = [
  {
    id: 1,
    title: "Meu Portfólio",
    description: "Este site, feito com React e TypeScript.",
    technologies: ["React", "TypeScript", "Vite"],
    repoUrl: "https://github.com/LucasTheodorodev/meu-portfolio",
  },
  {
    id: 2,
    title: "Lista de Tarefas",
    description: "App de tarefas com React e TypeScript.",
    technologies: ["React", "TypeScript"],
    repoUrl: "https://github.com/LucasTheodorodev/todo-app",
  },
];