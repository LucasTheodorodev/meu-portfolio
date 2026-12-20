import { FaGithub } from "react-icons/fa";
import { ProjectCard } from "../components/ProjectCard";
import { Section } from "../components/Section";
import { projects } from "../data/projects";
import styles from "./Projects.module.css";

export function Projects() {
  return (
    <Section id="projects" title="Projetos em Destaque">
      <ul className={styles.grid}>
        {projects.map((project) => (
          <li key={project.id}>
            <ProjectCard project={project} />

            {/* Contêiner com a largura do card: centraliza o ícone nele */}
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
    </Section>
  );
}