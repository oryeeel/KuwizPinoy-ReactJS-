import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Sidebar.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Hamburger Toggle */}
      <button
        className="sidebar-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Sidebar"
      >
        ☰
      </button>

      {/* Sidebar Navigation */}
      <aside className={`sidebar ${isOpen ? "open" : ""}`} id="sidebar">
        <div className="sidebar-logo">KuwizPinoy</div>
        <nav className="sidebar-links">
          <Link to="/" className="sidebar-link" onClick={() => setIsOpen(false)}>
            Home
          </Link>
          <Link to="/quiz" className="sidebar-link" onClick={() => setIsOpen(false)}>
            Quiz
          </Link>
          <Link to="/about" className="sidebar-link" onClick={() => setIsOpen(false)}>
            About Us
          </Link>
          <Link to="/contact" className="sidebar-link" onClick={() => setIsOpen(false)}>
            Contact Us
          </Link>
        </nav>
      </aside>
    </>
  );
}
