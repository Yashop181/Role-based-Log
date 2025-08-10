import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css"; // External CSS

export default function Navbar({ role, setToken, setRole }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    setToken(null);
    setRole(null);
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="navbar-logo">MyApp</Link>
        {role === "admin" && <Link to="/admin" className="navbar-link">Admin Dashboard</Link>}
        {role === "user" && <Link to="/user" className="navbar-link">User Dashboard</Link>}
      </div>

      <div className="navbar-right">
        <button onClick={handleLogout} className="navbar-button">Logout</button>
      </div>
    </nav>
  );
}
