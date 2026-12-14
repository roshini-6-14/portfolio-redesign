
import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import "./Header.css";
import ThemeToggle from "./ThemeToggle";

const links = [
  { number: "01", name: "Home", id: "home" },
  { number: "02", name: "About", id: "about" },
  { number: "03", name: "Research", id: "portfolio" },
  { number: "04", name: "Career", id: "resume" },
  { number: "05", name: "Gallery", id: "gallery" },
  { number: "06", name: "Courses", id: "courses" },
  { number: "07", name: "Leadership", id: "leadership" },
  { number: "08", name: "Memberships", id: "memberships" },
  { number: "09", name: "Testimonials", id: "testimonials" },
  { number: "10", name: "Contact", id: "contact" }
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );

    links.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

    setMenuOpen(false);
  };

  return (
    <header className="editorial-header">

      {/* Main identity section */}
      <div className="editorial-masthead">
        <div className="masthead-topline">
          <span>CHENNAI · INDIA</span>
        </div>

        <div className="masthead-main">
          <div>
            <p className="masthead-eyebrow">
              ACADEMIC PROFILE & PROFESSIONAL PORTFOLIO
            </p>

            <h1>Dr. S. Radha Rammohan</h1>

            <p className="masthead-designation">
              PROFESSOR <span>·</span> RESEARCHER <span>·</span> ACADEMIC LEADER
            </p>
          </div>

          <div className="masthead-years">
            <strong>30+</strong>
            <span>YEARS OF<br />EXPERIENCE</span>
          </div>
        </div>
      </div>

      {/* Navigation strip */}
      <div className="editorial-nav">

        <nav className="editorial-links" aria-label="Main navigation">
          {links.slice(0, 4).map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={active === link.id ? "current" : ""}
              onClick={(event) => {
                event.preventDefault();
                goTo(link.id);
              }}
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="editorial-nav-actions">
          <ThemeToggle />

            <button
              className="all-sections-button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-label="Explore all sections"
            >
              ALL SECTIONS
              <ArrowUpRight size={15} />
            </button>
        </div>
      </div>

      {/* Full-screen navigation */}
      <div
        className={`editorial-overlay ${menuOpen ? "open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <div className="overlay-top">
          <div>
            <span>DR. S. RADHA RAMMOHAN</span>
            <h2>Explore the portfolio.</h2>
          </div>

          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            tabIndex={menuOpen ? 0 : -1}
          >
            CLOSE <X size={20} />
          </button>
        </div>

        <div className="overlay-grid">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              tabIndex={menuOpen ? 0 : -1}
              onClick={(event) => {
                event.preventDefault();
                goTo(link.id);
              }}
            >
              <span>{link.number}</span>
              <strong>{link.name}</strong>
              <ArrowUpRight size={19} />
            </a>
          ))}
        </div>

        <div className="overlay-bottom">
          <span>ACADEMIC PORTFOLIO</span>
          <span>CHENNAI · INDIA</span>
        </div>
      </div>

    </header>
  );
}

export default Header;
