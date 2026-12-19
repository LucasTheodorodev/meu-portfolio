import { Link, NavLink } from "react-router";
import { useScrolled } from "../hooks/useScrolled";
import { navItems } from "../data/navigation";
import { profile } from "../data/profile";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./Header.module.css";

export function Header() {
  const scrolled = useScrolled();

  return (
    // Quando rolado, acrescenta a classe "scrolled" (fundo desfocado)
    <header
      className={scrolled ? `${styles.header} ${styles.scrolled}` : styles.header}
    >
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          {profile.name}
          <span className={styles.dot}>.dev</span>
        </Link>

        <div className={styles.actions}>
          <nav aria-label="Navegação principal">
            <ul className={styles.list}>
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    className={({ isActive }) =>
                      isActive ? `${styles.link} ${styles.active}` : styles.link
                    }
                  >
                    {item.label}
                  </NavLink>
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