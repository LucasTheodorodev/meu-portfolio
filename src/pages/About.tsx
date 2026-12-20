import { Section } from "../components/Section";
import { profile } from "../data/profile";
import styles from "./About.module.css";

export function About() {
  // Desestruturação: separa o 1º parágrafo (lead) dos demais (rest)
  const [lead, ...rest] = profile.about;

  return (
    <Section id="about" title="Sobre mim">
      {/* O layout define as duas colunas: apresentação | demais parágrafos */}
      <div className={styles.layout}>
        <p className={styles.lead}>{lead}</p>

        <div className={styles.text}>
          {rest.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </Section>
  );
}