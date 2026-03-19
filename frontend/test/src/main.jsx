import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { loadRuntimeConfig } from "./runtimeConfig";

function renderApp() {
  createRoot(document.getElementById("root")).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

async function bootstrap() {
  try {
    await loadRuntimeConfig();
  } catch (e) {
    console.error("Runtime config failed, continuing with defaults:", e);
  } finally {
    renderApp();
  }
}

bootstrap();