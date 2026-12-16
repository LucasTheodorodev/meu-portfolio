// Formato de um projeto do portfólio
export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  repoUrl: string;
  liveUrl?: string; // "?" = opcional (nem todo projeto tem demo)
}
