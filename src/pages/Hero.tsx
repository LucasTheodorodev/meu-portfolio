import { FaReact } from "react-icons/fa";
import { SocialLinks } from "../components/SocialLinks";
import { profile } from "../data/profile";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero}>
      <div>
        <h1 className={styles.title}>
          {profile.role}{" "}
          {/* aria-hidden: o logo é decorativo, leitores de tela ignoram */}
          <FaReact className={styles.reactLogo} aria-hidden="true" />
        </h1>

        <p className={styles.summary}>
          Olá, eu sou o {profile.name}. {profile.summary}
        </p>
        <p className={styles.location}>📍 {profile.location}</p>

        <SocialLinks />
      </div>

      <img
        src={profile.photo}
        alt={`Foto de ${profile.name}`}
        className={styles.photo}
      />
    </section>
  );
}