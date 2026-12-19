import { FaReact } from "react-icons/fa";
import { ResumeButton } from "../components/ResumeButton";
import { SocialLinks } from "../components/SocialLinks";
import { profile } from "../data/profile";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero}>
      <div>
        <h1 className={styles.title}>
          {profile.role}{" "}
          <FaReact className={styles.reactLogo} aria-hidden="true" />
        </h1>

        <p className={styles.summary}>
          Olá, eu sou {profile.name}. {profile.summary}
        </p>
        <p className={styles.location}>📍 {profile.location}</p>

        {/* Ícones sociais e botão na mesma linha */}
        <div className={styles.actions}>
          <SocialLinks />
          <ResumeButton />
        </div>
      </div>

      <img
        src={profile.photo}
        alt={`Foto de ${profile.name}`}
        width={320}
        height={320}
        className={styles.photo}
      />
    </section>
  );
}