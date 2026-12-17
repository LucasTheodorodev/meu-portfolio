import { navItems } from "../data/navigation";
import { profile } from "../data/profile";
import styles from "./Header.module.css";

// Responsabilidade única: cabeçalho com logo e menu
export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <a href="#top" className={styles.logo}>
          {profile.name}
        </a>

        {/* aria-label ajuda leitores de tela a identificar o menu */}
        <nav aria-label="Navegação principal">
          <ul className={styles.list}>
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={styles.link}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}