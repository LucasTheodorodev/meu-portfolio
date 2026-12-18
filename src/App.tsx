import { Route, Routes } from "react-router";
import { Layout } from "./components/Layout";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Home } from "./pages/Home";
import { Projects } from "./pages/Projects";

export default function App() {
  return (
    <Routes>
      {/* Todas as páginas filhas usam o mesmo Layout */}
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="sobre" element={<About />} />
        <Route path="projetos" element={<Projects />} />
        <Route path="contato" element={<Contact />} />
      </Route>
    </Routes>
  );
}