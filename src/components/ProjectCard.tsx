import type { Project } from "../types/project";
import styles from "./ProjectCard.module.css";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{project.title}</h3>
      <p className={styles.description}>{project.description}</p>

      <ul className={styles.tags}>
        {project.technologies.map((tech) => (
          <li key={tech} className={styles.tag}>
            {tech}
          </li>
        ))}
      </ul>

      <div className={styles.links}>
        <a href={project.repoUrl} target="_blank" rel="noreferrer">
          Código
        </a>

        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noreferrer">
            Demo
          </a>
        )}
      </div>
    </article>
  );
}