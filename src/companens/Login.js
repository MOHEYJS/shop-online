import React, { useState } from "react";
import logo from "../images/icons/360_F_331938599_nmkc39B7E74s1G5P01b0YCJ6x0MNMqJz_prev_ui.png";

import { Link } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useAuth } from "../context/GlobalState";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useTheme } from "../../src/ThemeContext";

const Login = () => {
  const { theme } = useTheme();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const signIn = (e) => {
    e.preventDefault(); // صح ✅

    signInWithEmailAndPassword(auth, email, password)
      .then((authUser) => {
        // Signed in
        if (authUser) {
          navigate("/");
        }
      })
      .catch((error) => alert(error.message));
  };
  const register = (e) => {
    e.preventDefault(); // صح ✅

    createUserWithEmailAndPassword(auth, email, password)
      .then((authUser) => {
        // Signed in
        navigate("/");
      })
      .catch((error) => alert(error.message));
  };

  return (
    <div
      key={theme}
      className={`container py-5${
        theme === "dark" ? "bg-dark text-white" : "bg-light text-dark"
      }`}>
      {/* Logo */}
      <div className="text-center mb-4">
        <Link to="/" className="navbar-brand">
          <img src={logo} alt="logo-amazon" style={{ width: "200px" }} />
        </Link>
      </div>

      {/* Login Box */}

      <div
        className={`card mx-auto p-4 ${
          theme === "dark" ? "bg-dark text-white" : "bg-light text-dark"
        }`}
        style={{ maxWidth: "400px" }}>
        <h2 className="mb-4 text-center">Sign-in</h2>

        <form>
          {/* Email */}
          <div className="mb-3">
            <label className="form-label">E-mail</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Sign in Button */}
          <div className="d-grid mb-3">
            <button type="submit" className="btn btn-warning" onClick={signIn}>
              Sign in
            </button>
          </div>

          {/* Text */}
          <p className="small text-muted">
            By continuing, you agree to online shop's{" "}
            <a href="#">Conditions of Use</a> and <a href="#">Privacy Notice</a>
            .
          </p>

          {/* Register Button */}
          <div className="d-grid mt-3">
            <button
              className="btn btn-light border"
              type="submit"
              onClick={register}>
              Create your online shop account
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
