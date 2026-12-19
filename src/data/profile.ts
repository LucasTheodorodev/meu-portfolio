import type { Profile } from "../types/profile";
import photo from "../assets/profile.jpg";

export const profile: Profile = {
  name: "Lucas",
  role: "Desenvolvedor React",
  location: "São Caetano do Sul, São Paulo",
  photo,
  summary: "Desenvolvedor Full Stack | React.js | Next.js | Typescript | Node.js",
  about: [
    "Desenvolvedor Full Stack formado em Análise e Desenvolvimento de Sistemas, apaixonado por criar interfaces modernas, rápidas e intuitivas que fazem diferença na experiência de quem as usa.",

    "Meu foco está no desenvolvimento de aplicações web com JavaScript, TypeScript, React e Next.js, sempre atento a performance, responsividade, acessibilidade e boas práticas de código. Utilizo Bootstrap para entregar layouts consistentes, escaláveis e bem acabados.",

    "Também tenho conhecimentos Back-end com Node.js e bancos de dados SQL, o que me permite entender como os dados fluem do servidor até a tela, integrar o Front-end com APIs de forma eficiente e colaborar com mais autonomia e clareza com times de desenvolvimento.",

    "Busco evoluir constantemente, construir produtos que unam qualidade técnica e boa experiência de uso e trabalhar em equipes onde eu possa contribuir e aprender.",
  ],
  githubUrl: "https://github.com/LucasTheodorodev",
  linkedinUrl: "https://www.linkedin.com/in/lucas-theodoro-ribas/",
  resumeUrl: "/curriculo-lucas.pdf",
  email: "theodoro.lucas@yahoo.com.br",
};