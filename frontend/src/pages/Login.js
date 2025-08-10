// Login.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css"; // External CSS

export default function Login({ setToken, setRole }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post("http://localhost:8000/api/auth/login", {
        email,
        password,
      });

      // Store token & role in localStorage
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);

      // Update App state immediately
      setToken(data.token);
      setRole(data.role);

      // Redirect based on role
      navigate(data.role === "admin" ? "/admin" : "/user");
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  return (
<div className="login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <h2 className="login-title">Welcome Back 👋</h2>
        <p className="login-subtitle">Please login to your account</p>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
          className="login-input"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
          className="login-input"
        />

        <button type="submit" className="login-button">
          Login
        </button>
        <p className="login-footer">
          Don’t have an account? <a href="/register">Sign Up</a>
        </p>
      </form>
    </div>
  );
}
