import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Route, Routes } from "react-router-dom";
import Header from "./companens/Header";
import Login from "./companens/Login";
import "bootstrap-icons/font/bootstrap-icons.css";
import { auth } from "./firebase";
import { useAuth } from "./context/GlobalState";
import Home from "./companens/Home";
import { useTranslation } from "react-i18next";
import "./i18n";
import { useTheme } from "../src/ThemeContext";
import Checkout from "./companens/Checkout";
import Footer from "./companens/Footer";
import HeroSection from "./companens/HeroSection";
import SkillsAndStatsSection from "./companens/SkillsAndStatsSection";
const App = () => {
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    document.body.className =
      theme === "dark" ? "bg-dark text-white" : "bg-light text-dark";
  }, [theme]);

  const { t, i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    document.dir = lng === "ar" ? "rtl" : "ltr"; // يغيّر اتجاه الصفحة
  };
  const { dispatch } = useAuth();
  useEffect(() => {
    auth.onAuthStateChanged((authUser) => {
      if (authUser) {
        dispatch({
          type: "SET_USER",
          user: authUser,
        });
      } else {
        dispatch({
          type: "SET_USER",
          user: null,
        });
      }
    });
  }, []);
  return (
    <div className="App">
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />

              <Home theme={theme} />
              <SkillsAndStatsSection />
              <HeroSection />
            </>
          }
        />
        <Route
          path="/checkout"
          element={
            <>
              <Header />
              <Checkout />
            </>
          }
        />
 

        <Route path="*" element={<h1>not fount</h1>} />
        <Route path="/login" element={<Login />} />
      </Routes>

      <Footer />
    </div>
  );
};

export default App;
