import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { LandingPageLight } from "./screens/LandingPageLight";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <LandingPageLight />
  </StrictMode>,
);
