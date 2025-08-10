import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1 className="home-title">Welcome to MyApp</h1>
        <p className="home-subtitle">
          Your one-stop solution for managing everything effortlessly.
        </p>
      </div>
    </div>
  );
}
