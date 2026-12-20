import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { ProjectCard } from "../components/ProjectCard";
import { Section } from "../components/Section";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { revealDelay } from "../utils/reveal";
import styles from "./Projects.module.css";

export function Projects() {
  const reposUrl = `${profile.githubUrl}?tab=repositories`;

  return (
    <Section id="projects" title="Projetos em Destaque">
      <ul className={styles.grid}>
        {projects.map((project, index) => (
          // A animação fica no <li> (card + ícone entram juntos)
          <li key={project.id} className="reveal" style={revealDelay(1 + index)}>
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

      <div
        className={`${styles.more} reveal`}
        style={revealDelay(projects.length + 1)}
      >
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