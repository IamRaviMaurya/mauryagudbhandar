import { useState } from "react";
import { ChevronRight, Menu, X } from "lucide-react";
import BilingualText from "./BilingualText.jsx";
import { navigationItems } from "../data/siteContent.js";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="topbar">
      <a className="brand" href="#home" aria-label="Maurya Gud Bhandar home">
        <span className="brand-mark">MGB</span>
        <span>
          <strong>Maurya Gud Bhandar</strong>
          <small>
            <span>Premium Farm-to-Table Jaggery</span>
            <span lang="hi">शुद्ध गुड़ • खेत से घर तक</span>
          </small>
        </span>
      </a>

      <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Primary navigation">
        {navigationItems.map((item) => (
          <a href={item.href} key={item.label} onClick={() => setMenuOpen(false)}>
            <BilingualText en={item.label} hi={item.labelHi} />
          </a>
        ))}
      </nav>

      <a className="nav-cta" href="#contact">
        <BilingualText en="Bulk Enquiry" hi="थोक पूछताछ" />
        <ChevronRight size={16} strokeWidth={1.9} />
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        onClick={() => setMenuOpen((value) => !value)}
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
    </header>
  );
}

export default Header;
