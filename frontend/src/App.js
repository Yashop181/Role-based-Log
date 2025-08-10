import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import PublicHeader from "./pages/PublicHeader"; // Public navbar
import DashboardNavbar from "./pages/Navbar"; // Private navbar
import Home from "./pages/Home";
function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [role, setRole] = useState(localStorage.getItem("role"));

  return (
    <Router>
      {/* ✅ Public Header always visible */}
      <PublicHeader />

      <Routes>
        <Route
          path="/"
          element={
            token
              ? role === "admin"
                ? <Navigate to="/admin" />
                : <Navigate to="/user" />
              : <Login setToken={setToken} setRole={setRole} />
          }
        />
        <Route path="/register" element={<Register />} />

        {/* Admin Dashboard */}
        <Route
          path="/admin"
          element={
            token && role === "admin" ? (
              <>
                <DashboardNavbar role={role} setToken={setToken} setRole={setRole} />
                <AdminDashboard />
              </>
            ) : (
              <Navigate to="/" />
            )
          }
        />

        {/* User Dashboard */}
        <Route
          path="/user"
          element={
            token && role === "user" ? (
              <>
                <DashboardNavbar role={role} setToken={setToken} setRole={setRole} />
                <UserDashboard />
              </>
            ) : (
              <Navigate to="/" />
            )
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
