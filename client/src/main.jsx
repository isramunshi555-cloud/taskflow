
import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Auth from "./Auth.jsx";

function Root() {
  const [authenticated, setAuthenticated] = useState(() => {
    return Boolean(localStorage.getItem("taskflow-token"));
  });

  return authenticated ? (
    <App />
  ) : (
    <Auth onAuthenticated={() => setAuthenticated(true)} />
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Root />
  </StrictMode>
);
