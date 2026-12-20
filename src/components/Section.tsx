import type { ReactNode } from "react";
import styles from "./Section.module.css"; // importa os estilos como um objeto

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className={styles.section}>
      <h1 className={`${styles.title} reveal`}>{title}</h1>
      {children}
    </section>
  );
}