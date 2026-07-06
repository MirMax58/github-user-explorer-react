import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/globals.css";
import "./styles/reset.css";
import "./components/Header/Header.css";
import "./components/SearchForm/searchFormInput.css";
import "./components/UserCard/userCard.css";
import "./components/SavedUsers/SavedUsers.css";
import "./components/Footer/Footer.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
