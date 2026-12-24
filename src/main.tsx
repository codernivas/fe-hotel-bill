import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import "./styles/main.scss"
import { PWAProvider } from "./context/PWAContext";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <PWAProvider>
      <App />
    </PWAProvider>
  </React.StrictMode>,
);
