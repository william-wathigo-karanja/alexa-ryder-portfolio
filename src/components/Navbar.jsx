import React, { useState } from "react";
import { Link as ScrollLink, animateScroll as scroll } from "react-scroll";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const [expanded, setExpanded] = useState(false);

  const toggleMenu = () => setExpanded(!expanded);
  const closeMenu = () => setExpanded(false);

  const links = ["Home", "About", "Music", "Gallery", "Events", "Contact"];

  return (
    <nav className="navbar navbar-expand-md navbar-dark fixed-top" style={{ background: "rgba(0,0,0,0.85)" }}>
      <div className="container">
        <span className="navbar-brand fw-bold" style={{ cursor: "pointer" }} onClick={() => scroll.scrollToTop()}>
          Alexa Ryder
        </span>
        <button className="navbar-toggler" type="button" onClick={toggleMenu}>
          {expanded ? <FiX color="white" /> : <FiMenu color="white" />}
        </button>
        <div className={`collapse navbar-collapse ${expanded ? "show" : ""}`}>
          <ul className="navbar-nav ms-auto">
            {links.map((link) => (
              <li className="nav-item" key={link}>
                <ScrollLink
                  to={link.toLowerCase()}
                  smooth
                  offset={-70}
                  duration={600}
                  onClick={closeMenu}
                  className="nav-link"
                  style={{ cursor: "pointer" }}
                >
                  {link}
                </ScrollLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
