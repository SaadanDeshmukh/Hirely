
import { useState } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand" onClick={closeMenu}>
        <h2 className="logo">
          Hirely<span>.</span>
        </h2>
      </Link>

      <button
        type="button"
        className={`mobile-menu-toggle ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="navbar-menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div
        id="navbar-menu"
        className={`navbar-menu ${menuOpen ? "open" : ""}`}
      >
        <div className="nav-links">
          <a href="/#jobs" onClick={closeMenu}>Find Jobs</a>
          <a href="/#companies" onClick={closeMenu}>Companies</a>
          <a href="/#about" onClick={closeMenu}>About</a>
        </div>

        <div className="nav-buttons">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === "light" ? "Dark" : "Light"}
          </button>

          <Link to="/login" className="login-btn" onClick={closeMenu}>
            Login
          </Link>

          <Link to="/register" className="signup-btn" onClick={closeMenu}>
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
