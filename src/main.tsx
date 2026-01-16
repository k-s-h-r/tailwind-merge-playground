import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./1_tailwind.css";
import "./styles.css";

const rootElement = document.querySelector("#app");
if (!rootElement) {
  throw new Error("Missing #app element");
}

createRoot(rootElement).render(<App />);
