import { FaReact } from "react-icons/fa";
import { ResumeButton } from "../components/ResumeButton";
import { SocialLinks } from "../components/SocialLinks";
import { profile } from "../data/profile";
import { revealDelay } from "../utils/reveal";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero}>
      <div>
        <h1 className={`${styles.title} reveal`}>
          {profile.role}{" "}
          <FaReact className={styles.reactLogo} aria-hidden="true" />
        </h1>

        <p className={`${styles.summary} reveal`} style={revealDelay(1)}>
          Olá, eu sou {profile.name}. {profile.summary}
        </p>
        <p className={`${styles.location} reveal`} style={revealDelay(2)}>
          📍 {profile.location}
        </p>

        <div className={`${styles.actions} reveal`} style={revealDelay(3)}>
          <SocialLinks />
          <ResumeButton />
        </div>
      </div>

      <img
        src={profile.photo}
        alt={`Foto de ${profile.name}`}
        width={320}
        height={320}
        className={`${styles.photo} reveal`}
        style={revealDelay(2)}
      />
    </section>
  );
}