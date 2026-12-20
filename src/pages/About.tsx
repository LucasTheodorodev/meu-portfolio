import illustration from "../assets/about-illustration.webp";
import { Section } from "../components/Section";
import { profile } from "../data/profile";
import styles from "./About.module.css";

export function About() {
  // Desestruturação: separa o 1º parágrafo (lead) dos demais (rest)
  const [lead, ...rest] = profile.about;

  return (
    <Section id="about" title="Sobre mim">
      <div className={styles.layout}>
        {/* Coluna da esquerda: apresentação + ilustração */}
        <div className={styles.intro}>
          <p className={styles.lead}>{lead}</p>

          {/* alt vazio: a imagem é decorativa, não traz informação nova */}
          <img
            src={illustration}
            alt=""
            width={740}
            height={468}
            className={styles.illustration}
          />
        </div>

        {/* Coluna da direita: demais parágrafos */}
        <div className={styles.text}>
          {rest.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </Section>
  );
}