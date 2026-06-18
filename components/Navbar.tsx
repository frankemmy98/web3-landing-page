"use client";

import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h2 className="logo">NovaChain</h2>

        {/* Desktop Links */}
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#token">Token</a>
          <a href="#roadmap">Roadmap</a>
          <a href="#team">Team</a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="hamburger"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>

      {isOpen && (
        <div className="mobile-menu">
          <a href="#about" onClick={() => setIsOpen(false)}>
            About
          </a>
          <a href="#token" onClick={() => setIsOpen(false)}>
            Token
          </a>
          <a href="#roadmap" onClick={() => setIsOpen(false)}>
            Roadmap
          </a>
          <a href="#team" onClick={() => setIsOpen(false)}>
            Team
          </a>
        </div>
      )}
    </nav>
  );
}
