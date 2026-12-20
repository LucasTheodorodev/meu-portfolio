import { profile } from "../data/profile";
import styles from "./Footer.module.css";
import { revealDelay } from "../utils/reveal";

// Responsabilidade única: rodapé do site
export function Footer() {
  // O ano é calculado: não precisa lembrar de atualizar todo janeiro
  const year = new Date().getFullYear();

  return (
    <footer className={`${styles.footer} fade`} style={revealDelay(6)}>
      {/* A caixa com borda leve envolve o texto */}
      <div className={styles.box}>
        <p className={styles.copy}>
          © {year} {profile.name}. Todos os direitos reservados.
        </p>
        <p className={styles.made}>Desenvolvido com React, TypeScript e Vite.</p>
      </div>
    </footer>
  );
}