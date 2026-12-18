import { Outlet } from "react-router";
import { Header } from "./Header";
import { ScrollToTop } from "./ScrollToTop";

// Estrutura comum a todas as páginas: cabeçalho fixo + conteúdo da rota
export function Layout() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        {/* Outlet é onde a página da rota atual aparece */}
        <Outlet />
      </main>
    </>
  );
}