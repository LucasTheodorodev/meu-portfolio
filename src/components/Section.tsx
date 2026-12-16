import type { ReactNode } from "react";

interface SectionProps {
  id: string; // usado depois para links de navegação (#projects)
  title: string;
  children: ReactNode; // qualquer conteúdo colocado dentro da seção
}

// Padroniza o título e a estrutura de todas as seções
export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}