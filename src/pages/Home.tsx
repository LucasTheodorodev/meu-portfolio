import { TechStack } from "../components/TechStack";
import { Hero } from "./Hero";

// A home é limpa: só apresentação e tecnologias
export function Home() {
  return (
    <>
      <Hero />
      <TechStack />
    </>
  );
}