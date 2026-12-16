import { Section } from "../components/Section";
import { ProjectCard } from "../components/ProjectCard";
import { projects } from "../data/projects";

export function Projects() {
  return (
    <Section id="projects" title="Projetos">
      {/* "key" ajuda o React a identificar cada item da lista */}
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </Section>
  );
}