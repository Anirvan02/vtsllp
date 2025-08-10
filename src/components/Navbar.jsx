import React, { useState } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="logo">
        <img src="/logo.png" alt="VTSIIP Logo" />
      </div>

      <div className={`hamburger ${menuOpen ? "active" : ""}`} onClick={() => setMenuOpen(!menuOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <nav>
        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          <li><a href="#home">Home</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#3d-exterior-portfolio">Portfolio</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact" className="btn">Contact Us</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
