import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* BrowserRouter: 브라우저 URL 기반 Routing 환경(Context) 제공 */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
