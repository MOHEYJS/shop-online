import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { BrowserRouter as Router, useLinkClickHandler } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import GlobalProvider from "./context/GlobalState";
import { ThemeProvider } from "../src/ThemeContext"; // تأكد من المسار

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Router>
      <GlobalProvider>
        <ThemeProvider>
          {" "}
          {/* ✅ أضف السطر ده */}
          <App />
        </ThemeProvider>
      </GlobalProvider>
    </Router>
  </React.StrictMode>
);
