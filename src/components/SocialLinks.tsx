import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "../data/profile";
import styles from "./SocialLinks.module.css";

interface SocialLinksProps {
  size?: number; // "?" = opcional
}

// size = 28: valor padrão quando ninguém informar (Hero continua igual)
export function SocialLinks({ size = 28 }: SocialLinksProps) {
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
          <FaLinkedin size={size} />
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
          <FaGithub size={size} />
        </a>
      </li>
    </ul>
  );
}