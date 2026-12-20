import illustration from "../assets/about-illustration.webp";
import { Section } from "../components/Section";
import { profile } from "../data/profile";
import { revealDelay } from "../utils/reveal";
import styles from "./About.module.css";

export function About() {
  const [lead, ...rest] = profile.about;

  return (
    <Section id="about" title="Sobre mim">
      <div className={styles.layout}>
        <div className={styles.intro}>
          <p className={`${styles.lead} reveal`} style={revealDelay(1)}>
            {lead}
          </p>

          <img
            src={illustration}
            alt=""
            width={740}
            height={468}
            className={`${styles.illustration} reveal`}
            style={revealDelay(3)}
          />
        </div>

        <div className={styles.text}>
          {rest.map((paragraph, index) => (
            <p
              key={paragraph}
              className="reveal"
              style={revealDelay(2 + index)}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </Section>
  );
}