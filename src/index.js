import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import {  HelmetProvider } from "react-helmet-async";
import { ThemeProvider } from "./comp/ThemeContext";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <HelmetProvider>
      <ThemeProvider>
        <App></App>
      </ThemeProvider>
    </HelmetProvider>
  </React.StrictMode>
);
