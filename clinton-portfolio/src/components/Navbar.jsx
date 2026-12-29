import { useState } from "react";
import "../styles/Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Experience", "#experience"],
    ["Education", "#education"],
    ["Projects", "#projects"],
    ["Contact", "#contact"]
  ];

  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top custom-navbar" aria-label="Main navigation">
      <div className="container">
        <a className="navbar-brand" href="#home" onClick={closeMenu}>
          Clinton Juma<span className="text-primary">.</span>
        </a>
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-label="Toggle navigation"
          aria-controls="navbarNav"
          aria-expanded={isOpen}
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className={`navbar-collapse ${isOpen ? "show" : ""}`} id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {links.map(([label, href]) => (
              <li className="nav-item" key={href}>
                <a className="nav-link fw-medium" href={href} onClick={closeMenu}>{label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
