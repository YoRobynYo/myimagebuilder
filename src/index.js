import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./App.css"; // main app styles

// Create root and render App into #root from public/index.html
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
