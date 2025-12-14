import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { MoodProvider } from "./context/MoodContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <MoodProvider>
    <App />
  </MoodProvider>
);
