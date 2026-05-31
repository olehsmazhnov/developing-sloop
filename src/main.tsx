import React from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/geologica/latin-400.css";
import "@fontsource/geologica/latin-600.css";
import "@fontsource/geologica/latin-700.css";
import "@fontsource/geologica/latin-800.css";
import "@fontsource/geologica/latin-900.css";
import App from "./App";
import "./styles/global.css";

createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
