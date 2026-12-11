import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import "@fontsource-variable/dm-sans/index.css";
import "@fontsource/archivo-black/latin-400.css";
import "@fontsource/caveat/latin-700.css";
import "lenis/dist/lenis.css";
import "./index.css";
import App from "./App";
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </StrictMode>,
);
