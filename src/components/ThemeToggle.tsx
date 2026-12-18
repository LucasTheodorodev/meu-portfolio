import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "../hooks/useTheme";
import styles from "./ThemeToggle.module.css";

// Responsabilidade única: botão que alterna o tema
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className={styles.button}
      onClick={toggleTheme}
      // O botão só tem ícone, então o aria-label dá um nome para leitores de tela
      aria-label={isDark ? "Ativar tema claro" : "Ativar tema escuro"}
    >
      {/* No escuro mostra o sol (levar ao claro); no claro mostra a lua */}
      {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
    </button>
  );
}