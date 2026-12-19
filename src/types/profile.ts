export interface Profile {
  name: string;
  role: string;
  summary: string;
  about: string[];
  location: string; // novo: cidade/estado exibidos no Hero
  photo: string; // novo: caminho ou URL da foto
  githubUrl: string;
  linkedinUrl: string;
  resumeUrl: string; // caminho do currículo em PDF
  email: string;
}