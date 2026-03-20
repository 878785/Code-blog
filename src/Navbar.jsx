import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './App.css'
import logo from './assets/logo.png'

const Navbar = () => {

  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="logo-container">
        <img src={logo} alt="logo" className="logo" />
      </div>

      {/* Nav Links */}
      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to="/tutorials" onClick={() => setMenuOpen(false)}>Tutorials</Link>
        <Link to="/notes" onClick={() => setMenuOpen(false)}>Notes</Link>
        <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
        <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
      </div>

      {/* Right Side */}
      <div className="navbar-right">

        {/* Login Button */}
        <button 
          className="login-btn"
          onClick={() => navigate("/login")}   // ✅ FIXED
        >
          Login
        </button>

        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}  // ✅ FIXED naming
        >
          ☰
        </button>

      </div>

    </nav>
  )
}

export default Navbar;