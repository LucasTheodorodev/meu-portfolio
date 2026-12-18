import { techStack } from "../data/techStack";
import styles from "./TechStack.module.css";

export function TechStack() {
  return (
    <div className={styles.wrapper}>
      <h2 className={styles.label}>Minha Stack</h2>
      <span className={styles.divider} aria-hidden="true" />

      <ul className={styles.list}>
        {/* "icon: Icon" renomeia para maiúsculo: no JSX, componente precisa começar com maiúscula */}
        {techStack.map(({ name, icon: Icon, color }) => (
          <li key={name} className={styles.item}>
            <Icon size={32} color={color} title={name} />
          </li>
        ))}
      </ul>
    </div>
  );
}