import { SocialLinks } from "../components/SocialLinks";
import { profile } from "../data/profile";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div>
        <h1 className={styles.title}>
          {profile.role} <span aria-hidden="true">👋</span>
        </h1>

        <p className={styles.summary}>
          Olá, eu sou {profile.name}. {profile.summary}
        </p>
        <p className={styles.location}>📍 {profile.location}</p>

        <SocialLinks />
      </div>

      {/* alt descreve a imagem para quem não pode vê-la */}
      <img
        src={profile.photo}
        alt={`Foto de ${profile.name}`}
        className={styles.photo}
      />
    </section>
  );
}