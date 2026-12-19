import { useEffect, useState } from "react";

// Retorna true quando a página já foi rolada além do limite (em pixels)
export function useScrolled(threshold = 8) {
  // Valor inicial calculado só na 1ª renderização (função, sem parênteses na chamada)
  const [scrolled, setScrolled] = useState(() => window.scrollY > threshold);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);

    // "passive" avisa o navegador que não vamos bloquear a rolagem: mais fluido
    window.addEventListener("scroll", onScroll, { passive: true });

    // Limpeza: remove o "ouvinte" quando o componente sai da tela
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}