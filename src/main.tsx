import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./styles/field-manuals.css";
import "./styles/site.css";
import "./styles/decks.css";
import "./styles/courses.css";
import "./styles/craft.css";
import "./styles/papers.css";
import "./styles/browse.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
