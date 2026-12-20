import { techStack } from "../data/techStack";
import { revealDelay } from "../utils/reveal";
import styles from "./TechStack.module.css";

export function TechStack() {
  return (
    <div className={styles.wrapper}>
      <h2 className={`${styles.label} reveal`} style={revealDelay(4)}>
        Minha Stack
      </h2>
      <span
        className={`${styles.divider} reveal`}
        style={revealDelay(4)}
        aria-hidden="true"
      />

      <ul className={styles.list}>
        {/* "index" é a posição do ícone: cada um entra um pouco depois do anterior */}
        {techStack.map(({ name, icon: Icon, color }, index) => (
          <li
            key={name}
            className={`${styles.item} reveal`}
            style={revealDelay(4.5 + index * 0.7)}
          >
            <Icon size={32} color={color} title={name} />
          </li>
        ))}
      </ul>
    </div>
  );
}