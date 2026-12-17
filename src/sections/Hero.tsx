import { profile } from "../data/profile";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    // id="top" é o destino do clique no logo do Header
    <section id="top" className={styles.hero}>
      <h1 className={styles.name}>{profile.name}</h1>
      <p className={styles.role}>{profile.role}</p>
      <p className={styles.summary}>{profile.summary}</p>

      <div className={styles.actions}>
        <a href="#projects" className={styles.primary}>
          Ver projetos
        </a>
        <a
          href={profile.githubUrl}
          target="_blank"
          rel="noreferrer"
          className={styles.secondary}
        >
          GitHub
        </a>
      </div>
    </section>
  );
}