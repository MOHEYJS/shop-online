import React, { use } from "react";
import "../App.css";
import { Link } from "react-router-dom";
import logo from "../images/icons/360_F_331938599_nmkc39B7E74s1G5P01b0YCJ6x0MNMqJz_prev_ui.png";
import searchIcons from "../images/icons/search.png";
import { useAuth } from "../context/GlobalState";
import { auth } from "../firebase";
import "../companens/Home.css";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import { useTheme } from "../../src/ThemeContext";

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  useEffect(() => {
    document.body.className =
      theme === "dark" ? "bg-dark text-white" : "bg-light text-dark";
  }, [theme]);

  const { t, i18n } = useTranslation();
  const navbar = t("navbar", { returnObjects: true });

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    document.documentElement.setAttribute("dir", lng === "ar" ? "rtl" : "ltr");
    localStorage.setItem("lang", lng);
  };

  useEffect(() => {
    const savedLang = localStorage.getItem("lang") || "en";
    i18n.changeLanguage(savedLang);
    document.documentElement.setAttribute(
      "dir",
      savedLang === "ar" ? "rtl" : "ltr"
    );
  }, []);

  const { user , basket  } = useAuth();
  const handelAuthtentication = () => {
    auth.signOut();
  };
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark py-2">
      <div className="container-fluid">
        {/* Brand Logo */}
        <Link to="/" className="navbar-brand">
          <img
            src={logo}
            alt="logo"
            style={{ width: "100px" }}
            className="img-fluid"
          />
        </Link>

        {/* Toggler Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible Content */}
        <div className="collapse navbar-collapse" id="navbarContent">
          {/* Search Bar */}
          <div className="input-group mx-auto my-2 my-lg-0 w-100 w-lg-50">
            <input
              type="text"
              className="form-control"
              placeholder="Search"
              aria-label="Search"
            />
            <button className="btn btn-warning">
              <img src={searchIcons} alt="search" style={{ width: "20px" }} />
            </button>
          </div>

          {/* Navigation Links */}
          <ul className="navbar-nav ms-auto d-flex align-items-center gap-3">
            {/* Auth Link */}
            <li className="nav-item">
              <Link
                to={!user && "/login"}
                className="nav-link"
                onClick={handelAuthtentication}>
                <div>
                  <small>Hello, {user?.email}</small>
                  <div className="fw-bold">
                    {user ? t(navbar[0].signUp) : t(navbar[0].signIn)}
                  </div>
                </div>
              </Link>
            </li>

        
            {/* Cart */}
            <li className="nav-item position-relative">
              <Link to="/checkout" className="nav-link">
                <i className="bi bi-bag-check-fill fs-4"></i>
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning text-dark">
                  {basket?.length}
                </span>
              </Link>
            </li>

            {/* Theme Toggle */}
            <li className="nav-item">
              <button onClick={toggleTheme} className="btn btn-outline-light">
                {theme === "light" ? "🌙" : "☀️"}
              </button>
            </li>

            {/* Language Dropdown */}
            <li className="nav-item dropdown">
              <button
                className="btn btn-outline-light dropdown-toggle"
                id="langDropdown"
                data-bs-toggle="dropdown"
                aria-expanded="false">
                {i18n.language === "en" ? "English" : "العربية"}
              </button>
              <ul
                className="dropdown-menu dropdown-menu-end"
                aria-labelledby="langDropdown">
                <li
                  onClick={() => changeLanguage("en")}
                  className="dropdown-item">
                  English
                </li>
                <li
                  onClick={() => changeLanguage("ar")}
                  className="dropdown-item">
                  العربية
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;
