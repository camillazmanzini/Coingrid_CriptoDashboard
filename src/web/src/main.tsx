import React from "react";
import ReactDOM from "react-dom/client";
import App from "@/App";
import "@/styles/global.css";
import { FavoritesProvider } from "@/context/FavoritesContext";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <FavoritesProvider> 
  <React.StrictMode>
    <App />
  </React.StrictMode>
  </FavoritesProvider>
);