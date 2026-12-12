
import { useState } from "react";
import { CarFront, Menu, X, ArrowUpRight } from "lucide-react";
import "../styles/Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">

        {/* Brand Logo */}
        <a href="#home" className="nav-logo" onClick={closeMenu}>
          <div className="logo-icon">
            <CarFront size={25} />
          </div>
          <span>Drive<span className="logo-highlight">Ease</span></span>
        </a>

        {/* Navigation Links */}
        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#cars" onClick={closeMenu}>Our Cars</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </div>

        {/* CTA Button */}
        <a href="#contact" className="nav-button" onClick={closeMenu}>
          Book a Ride
          <ArrowUpRight size={17} />
        </a>

        {/* Mobile Menu Button */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>
    </nav>
  );
}

export default Navbar;
