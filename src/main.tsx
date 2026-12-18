import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/mulish/400.css";
import "@fontsource/mulish/600.css";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* BrowserRouter mantém a URL e a tela sincronizadas */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);