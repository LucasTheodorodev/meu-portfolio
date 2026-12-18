import type { IconType } from "react-icons";

// Uma tecnologia exibida na faixa "Tech Stack"
export interface Tech {
  name: string;
  icon: IconType; // o próprio componente do ícone
  color: string; // cor oficial da marca
}