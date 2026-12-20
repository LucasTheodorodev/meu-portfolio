import type { CSSProperties } from "react";

// Intervalo entre um elemento e o próximo da sequência (em milissegundos)
const STEP = 100;

// revealDelay(0) = imediato, revealDelay(1) = 100ms, revealDelay(2) = 200ms...
export function revealDelay(step: number): CSSProperties {
  return { animationDelay: `${step * STEP}ms` };
}