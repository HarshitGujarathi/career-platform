import { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">
        CareerPro
      </div>

      <div
        className="menu-icon"
        onClick={() =>
          setMenuOpen(!menuOpen)
        }
      >
        {menuOpen ? (
          <FaTimes />
        ) : (
          <FaBars />
        )}
      </div>

      <div
        className={`nav-links ${
          menuOpen ? "active" : ""
        }`}
      >
        <Link
          to="/"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          Home
        </Link>

        <Link
          to="/services"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          Services
        </Link>

        <Link
          to="/technologies"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          Technologies
        </Link>

        <Link
          to="/success-stories"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          Success Stories
        </Link>

        <Link
          to="/contact"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          Contact
        </Link>

        
      </div>
    </nav>
  );
}