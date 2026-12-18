import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "../data/profile";
import styles from "./SocialLinks.module.css";

// Responsabilidade única: ícones de redes sociais
export function SocialLinks() {
  return (
    <ul className={styles.list}>
      <li>
        {/* aria-label: leitores de tela precisam de texto, já que o link só tem ícone */}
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
      <li>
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