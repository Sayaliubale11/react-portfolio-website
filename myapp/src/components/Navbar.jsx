import React from "react";
import { NavLink } from "react-router-dom";
import "../App.css";

const Navbar = () => {
  return (
    <nav className="navbar shadow-sm px-4 sticky-top bg-white">
      <div className="container-fluid d-flex justify-content-between align-items-center">
        <h2 className="nav-logo">MyPortfolio</h2>

        <ul className="nav-links d-flex gap-4 mb-0">
          <li><NavLink to="/" className="nav-link-item">Home</NavLink></li>
          <li><NavLink to="/about" className="nav-link-item">About</NavLink></li>
          <li><NavLink to="/skills" className="nav-link-item">Skills</NavLink></li>
          <li><NavLink to="/projects" className="nav-link-item">Projects</NavLink></li>
          <li><NavLink to="/services" className="nav-link-item">Services</NavLink></li>
          <li><NavLink to="/experience" className="nav-link-item">Experience</NavLink></li>
          <li><NavLink to="/contact" className="nav-link-item">Contact</NavLink></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
