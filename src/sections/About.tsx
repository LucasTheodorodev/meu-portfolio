import { Section } from "../components/Section";
import { profile } from "../data/profile";

// Responsabilidade única: exibir o texto "Sobre mim"
export function About() {
  return (
    <Section id="about" title="Sobre mim">
      <p>{profile.about}</p>
    </Section>
  );
}