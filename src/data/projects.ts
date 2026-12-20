import type { Project } from "../types/project";
import { tech } from "./techStack";
import portfolioImage from "../assets/projects/portfolio.webp";
import bikcraftImage from "../assets/projects/bikcraft.webp";
import sealImage from "../assets/projects/seal.webp";

// Mostre aqui só projetos que realmente existem
export const projects: Project[] = [
  {
    id: 1,
    title: "Meu Portfólio",
    image: portfolioImage,
    description: "Este site, feito com React e TypeScript.",
    technologies: [tech.react, tech.typescript, tech.vite],
    repoUrl: "https://github.com/LucasTheodorodev/meu-portfolio",
  },
  // TODO: substitua os dois itens abaixo pelos seus projetos reais
  {
    id: 2,
    title: "Bikcraft",
    image: bikcraftImage,
    description: "Descrição do projeto 2.",
    technologies: [tech.html, tech.css, tech.javascript],
    repoUrl: "https://github.com/LucasTheodorodev/Bikcraft-full",
    liveUrl: "https://lucastheodorodev.github.io/Bikcraft-full/",
  },
  {
    id: 3,
    title: "Seal",
    image: sealImage,
    description: "Descrição do projeto 3.",
    technologies: [tech.html, tech.css],
    repoUrl: "https://github.com/LucasTheodorodev/ProjetoPratico",
    liveUrl: "https://lucastheodorodev.github.io/ProjetoPratico/",
  },
];