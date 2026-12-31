import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App";
import MovieProvider from "./context/MovieContext";
import ThemeProvider from "./context/ThemeContext";

const redirectPath = new URLSearchParams(window.location.search).get("redirect");
const appBasePath = import.meta.env.BASE_URL.replace(/\/$/, "");

if (redirectPath?.startsWith("/") && !redirectPath.startsWith("//")) {
  window.history.replaceState(null, "", `${appBasePath}${redirectPath}`);
}

createRoot(document.getElementById("root")).render(
  <ThemeProvider>
    <StrictMode>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <MovieProvider>
          <App />
        </MovieProvider>
      </BrowserRouter>
    </StrictMode>
  </ThemeProvider>
);

