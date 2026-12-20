import { profile } from "../data/profile";
import styles from "./Footer.module.css";

// Responsabilidade única: rodapé do site
export function Footer() {
  // O ano é calculado: não precisa lembrar de atualizar todo janeiro
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className={styles.container}>
        <p className={styles.copy}>
          © {year} {profile.name}. Todos os direitos reservados.
        </p>
        <p className={styles.made}>Desenvolvido com React, TypeScript e Vite.</p>
      </div>
    </footer>
  );
}