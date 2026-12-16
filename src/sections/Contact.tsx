import { Section } from "../components/Section";
import { profile } from "../data/profile";

export function Contact() {
  return (
    <Section id="contact" title="Contato">
      <ul>
        <li>
          <a href={profile.githubUrl} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </li>
        <li>
          <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </li>
        <li>
          {/* mailto: abre o app de e-mail do visitante */}
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </li>
      </ul>
    </Section>
  );
}