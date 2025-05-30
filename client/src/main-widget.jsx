import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./AppWidget.jsx";
import "./index.scss";

window.addEventListener('DOMContentLoaded', () => {
  console.log("🔥 Виджет запускается");

  const widget = document.getElementById("widget");

  if (!widget) {
    console.error("❌ #widget не найден!");
    return;
  }

  console.log("✅ #widget найден, рендерим...");

  createRoot(widget).render(
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>
  );
});