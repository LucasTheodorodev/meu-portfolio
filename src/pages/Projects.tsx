import { ProjectCard } from "../components/ProjectCard";
import { Section } from "../components/Section";
import { projects } from "../data/projects";
import styles from "./Projects.module.css";

export function Projects() {
  return (
    <Section id="projects" title="Projetos em Destaque">
      {/* ul/li: é uma lista de projetos, o que ajuda leitores de tela */}
      <ul className={styles.grid}>
        {projects.map((project) => (
          <li key={project.id}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </Section>
  );
}