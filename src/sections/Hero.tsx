import { profile } from "../data/profile";

// Primeira coisa que o visitante vê
export function Hero() {
  return (
    <header>
      <h1>{profile.name}</h1>
      <p>{profile.role}</p>
      <p>{profile.summary}</p>
    </header>
  );
}