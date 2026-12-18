import type { NavItem } from "../types/navigation";

// O "href" com # leva até o elemento que tem o mesmo "id" na página
export const navItems: NavItem[] = [
  { label: "Home", href: "#top" },
  { label: "Sobre", href: "#about" },
  { label: "Projetos", href: "#projects" },
  { label: "Contato", href: "#contact" },
];