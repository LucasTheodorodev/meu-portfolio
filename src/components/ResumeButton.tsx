import { FiDownload } from "react-icons/fi";
import { profile } from "../data/profile";
import styles from "./ResumeButton.module.css";

// Responsabilidade única: link para baixar o currículo
export function ResumeButton() {
  return (
    <a
      href={profile.resumeUrl}
      // "download" sugere o nome do arquivo que será salvo no computador
      download={`Curriculo-${profile.name}.pdf`}
      className={styles.button}
    >
      <FiDownload aria-hidden="true" />
      Baixar currículo
    </a>
  );
}