
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";

import App from "./App.tsx";
// import { SettingsProvider } from "./context/SettingsContext";

import { ProductionProvider } from "./context/ProductionContext";

createRoot(document.getElementById("root")!).render(
  <StrictMode>

<ProductionProvider>



        <App />

    

</ProductionProvider>

  </StrictMode>
);
