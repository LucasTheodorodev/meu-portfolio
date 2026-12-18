import { Link, NavLink } from "react-router";
import { navItems } from "../data/navigation";
import { profile } from "../data/profile";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Link navega sem recarregar a página */}
        <Link to="/" className={styles.logo}>
          {profile.name}
          <span className={styles.dot}>.dev</span>
        </Link>

        <div className={styles.actions}>
          <nav aria-label="Navegação principal">
            <ul className={styles.list}>
              {navItems.map((item) => (
                <li key={item.to}>
                  {/* NavLink informa se o link está ativo (a página atual) */}
                  <NavLink
                    to={item.to}
                    end={item.to === "/"} // "/" só é ativo na home, não em todas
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