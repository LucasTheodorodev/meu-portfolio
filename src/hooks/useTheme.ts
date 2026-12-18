import { useEffect, useState } from "react";
import type { Theme } from "../types/theme";

const STORAGE_KEY = "theme";

// Descobre o tema inicial: escolha salva > preferência do sistema
function getInitialTheme(): Theme {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "light" || saved === "dark") return saved;

  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  return systemDark ? "dark" : "light";
}

// Hook personalizado: encapsula a lógica do tema
export function useTheme() {
  // Passar a FUNÇÃO (sem parênteses) faz o React chamá-la só na 1ª renderização
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  // Efeito: sempre que "theme" mudar, sincroniza com o <html> e com o navegador
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  return { theme, toggleTheme };
}