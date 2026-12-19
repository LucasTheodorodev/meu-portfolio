import type { Project } from "../types/project";
import styles from "./ProjectCard.module.css";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  // O card inteiro leva à demo (se existir) ou ao repositório
  // "??" = usa o valor da direita quando o da esquerda é undefined
  const href = project.liveUrl ?? project.repoUrl;
  const techNames = project.technologies.map((t) => t.name).join(", ");

  return (
    <a href={href} target="_blank" rel="noreferrer" className={styles.card}>
      {/* alt vazio: a imagem é decorativa, o nome do projeto já descreve o card */}
      {project.image && (
        <img
          src={project.image}
          alt=""
          loading="lazy"
          className={styles.image}
        />
      )}

      {/* Camada escura por cima da imagem, para o texto ficar legível */}
      <span className={styles.overlay} aria-hidden="true" />

      <div className={styles.content}>
        <h2 className={styles.title}>{project.title}</h2>

        {/* Ícones são visuais: a lista de nomes vai no texto para leitores de tela */}
        <ul className={styles.techs} aria-hidden="true">
          {project.technologies.map(({ name, icon: Icon }) => (
            <li key={name} title={name}>
              <Icon />
            </li>
          ))}
        </ul>

        <span className={styles.srOnly}>
          {project.description} Tecnologias: {techNames}.
        </span>
      </div>
    </a>
  );
}