import { createRoot } from "react-dom/client";
import { V13Mode } from "../player/V13Mode";
import "../player/styles.css";

createRoot(document.getElementById("root")!).render(
  <div className="app-shell app-shell-v13">
    <V13Mode />
  </div>,
);
