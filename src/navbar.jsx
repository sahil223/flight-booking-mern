import React, { useState } from "react";
import "./navbarstyle.css";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">

        <div className="logo">
          <span>✈</span> FlyEasy
        </div>

        <div className={`nav-menu ${isMenuOpen ? "active" : ""}`}>
          <a href="#home">Home</a>
          <a href="#flights">Flights</a>
          <a href="#hotels">Hotels</a>
          <a href="#offers">Offers</a>
          <a href="#contact">Contact</a>

          <div className="mobile-buttons">
            <button className="login-btn">Login</button>
            <button className="signup-btn">Sign Up</button>
          </div>
        </div>

        <div className="nav-buttons">
          <button className="login-btn">Login</button>
          <button className="signup-btn">Sign Up</button>
        </div>

        <button
          className={`hamburger ${isMenuOpen ? "open" : ""}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </div>
    </nav>
  );
};

export default Navbar;