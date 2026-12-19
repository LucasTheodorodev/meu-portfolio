import type { Tech } from "./tech";

// Formato de um projeto do portfólio
export interface Project {
  id: number;
  title: string;
  description: string; // usada para leitores de tela
  technologies: Tech[]; // agora são objetos do catálogo, com ícone
  repoUrl: string;
  liveUrl?: string; // "?" = opcional
  image?: string; // print do projeto (opcional por enquanto)
}