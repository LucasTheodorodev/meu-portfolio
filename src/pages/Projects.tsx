import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { ProjectCard } from "../components/ProjectCard";
import { Section } from "../components/Section";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import styles from "./Projects.module.css";

export function Projects() {
  // Página com a lista de repositórios, montada a partir do perfil
  const reposUrl = `${profile.githubUrl}?tab=repositories`;

  return (
    <Section id="projects" title="Projetos em Destaque">
      <ul className={styles.grid}>
        {projects.map((project) => (
          <li key={project.id}>
            <ProjectCard project={project} />

            <div className={styles.actions}>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Código de ${project.title} no GitHub`}
                title="Ver código no GitHub"
                className={styles.repo}
              >
                <FaGithub size={28} />
              </a>
            </div>
          </li>
        ))}
      </ul>

      {/* Botão para a lista completa de repositórios */}
      <div className={styles.more}>
        <a
          href={reposUrl}
          target="_blank"
          rel="noreferrer"
          className={styles.moreLink}
        >
          Mais projetos
          <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </Section>
  );
}