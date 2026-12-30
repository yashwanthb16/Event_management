import { Link } from "react-router-dom";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

function Navbar({ user, setUser }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <span className="brand-icon">E</span>
        EventEase
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <FiX /> : <FiMenu />}
      </button>

      <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to="/explore" onClick={() => setMenuOpen(false)}>Explore</Link>
        <Link to="/events" onClick={() => setMenuOpen(false)}>Events</Link>
        <Link to="/my-registrations" onClick={() => setMenuOpen(false)}>My Registrations</Link>
        <Link to="/organizer" onClick={() => setMenuOpen(false)}>Organizer</Link>
        <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>

        {user ? (
          <button
            className="nav-login nav-logout"
            onClick={() => {
              setUser(null);
              setMenuOpen(false);
            }}
          >
            Logout ({user})
          </button>
        ) : (
          <Link to="/login" className="nav-login" onClick={() => setMenuOpen(false)}>
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
