import type { Project } from "../types/project";

interface ProjectCardProps {
  project: Project;
}

// Responsabilidade única: exibir UM projeto
export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article>
      <h3>{project.title}</h3>
      <p>{project.description}</p>

      <ul>
        {project.technologies.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>

      <a href={project.repoUrl} target="_blank" rel="noreferrer">
        Código
      </a>

      {/* Só renderiza o link da demo se ele existir */}
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noreferrer">
          Demo
        </a>
      )}
    </article>
  );
}