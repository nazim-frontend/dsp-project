import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./style/style.css";
import AppRoutes from "./routes/AppRoutes.jsx";
import { BrowserRouter as Router } from "react-router-dom";
createRoot(document.getElementById("scaffoy")).render(
  <StrictMode>
    <Router>
      <AppRoutes />
    </Router>
  </StrictMode>
);
