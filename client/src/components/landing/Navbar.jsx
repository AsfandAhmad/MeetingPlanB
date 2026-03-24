import { Link } from "react-router-dom";

const Navbar = ({ links, mobileOpen, setMobileOpen }) => {
  return (
    <header className="landing-navbar navbar-dark">
      <div className="landing-wrap nav-inner">
        <Link to="/" className="brand brand-dark">
          <span className="brand-dot brand-dot-teal" /> equitum
        </Link>

        <nav className={`nav-links nav-links-dark ${mobileOpen ? "open" : ""}`}>
          <a href="#about" onClick={() => setMobileOpen(false)}>
            About us
          </a>
          <a href="#services" onClick={() => setMobileOpen(false)}>
            Services
          </a>
          <a href="#pricing" onClick={() => setMobileOpen(false)}>
            Pricing
          </a>
          <a href="#resources" onClick={() => setMobileOpen(false)}>
            Resources
          </a>
        </nav>

        <div className="nav-actions">
          <button className="btn ghost-dark">
            Get started
          </button>
          <button
            className="menu-btn menu-btn-dark"
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
