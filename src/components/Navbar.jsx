import { useState } from "react";
import { PROFILE } from "../data/portfolioData";
import { CloseIcon, FileTextIcon, MenuIcon, MoonIcon, SunIcon } from "./Icons";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ theme, onToggleTheme, onOpenResume }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar-wrap">
      <nav className="navbar container" aria-label="Main navigation">
        <a href="#home" className="brand" onClick={handleLinkClick}>
          <span className="brand-badge">{PROFILE.initials}</span>
          <span className="brand-text">
            <strong>{PROFILE.name}</strong>
            <small>Software Developer</small>
          </span>
        </a>

        <ul className="nav-links">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="nav-link">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>

          <button type="button" className="btn btn-primary btn-sm desktop-only" onClick={onOpenResume}>
            <FileTextIcon size={16} />
            <span>Resume</span>
          </button>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="mobile-drawer">
          <div className="container mobile-drawer-inner">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-link"
                onClick={handleLinkClick}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setMenuOpen(false);
                onOpenResume();
              }}
            >
              <FileTextIcon size={16} />
              <span>View & Download Resume</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
