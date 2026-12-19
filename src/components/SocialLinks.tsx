import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "../data/profile";
import styles from "./SocialLinks.module.css";

// Responsabilidade única: ícones de redes sociais
export function SocialLinks() {
  return (
    <ul className={styles.list}>
      <li className={styles.item}>
        <a
          href={profile.linkedinUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className={styles.link}
        >
          <FaLinkedin size={28} />
        </a>
      </li>
      <li className={styles.item}>
        <a
          href={profile.githubUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className={styles.link}
        >
          <FaGithub size={28} />
        </a>
      </li>
    </ul>
  );
}