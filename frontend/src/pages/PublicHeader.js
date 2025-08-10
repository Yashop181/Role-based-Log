import { Link } from "react-router-dom";
import "./PublicHeader.css"; // External CSS

export default function PublicHeader() {
  return (
    <header className="public-header">
      <div className="public-header-logo">
        <strong>MyApp</strong>
      </div>
      <nav className="public-header-nav">
        <Link to="/" className="public-header-link">Home</Link>
        <Link to="/about" className="public-header-link">About</Link>
        <Link to="/contact" className="public-header-link">Contact</Link>
        <Link to="/" className="public-header-link">Login</Link>
        <Link to="/register" className="public-header-link highlight">Register</Link>
      </nav>
    </header>
  );
}
