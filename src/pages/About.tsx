import { Section } from "../components/Section";
import { profile } from "../data/profile";
import styles from "./About.module.css";

export function About() {
  // Desestruturação: separa o 1º parágrafo (lead) dos demais (rest)
  const [lead, ...rest] = profile.about;

  return (
    <Section id="about" title="Sobre mim">
      <div className={styles.content}>
        <p className={styles.lead}>{lead}</p>

        {/* .map() cria um <p> para cada parágrafo restante */}
        {rest.map((paragraph) => (
          <p key={paragraph} className={styles.text}>
            {paragraph}
          </p>
        ))}
      </div>
    </Section>
  );
}