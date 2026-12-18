import { navItems } from "../data/navigation";
import { profile } from "../data/profile";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./Header.module.css";

// Responsabilidade única: cabeçalho com logo, menu e botão de tema
export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <a href="#top" className={styles.logo}>
          {profile.name}
          <span className={styles.dot}>.dev</span>
        </a>

        <div className={styles.actions}>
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

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}