import { Outlet } from "react-router";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { ScrollToTop } from "./ScrollToTop";

// Estrutura comum a todas as páginas: cabeçalho, conteúdo da rota e rodapé
export function Layout() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}