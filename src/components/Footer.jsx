
import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#resume" },
    { label: "Research", href: "#portfolio" },
    { label: "Gallery", href: "#gallery" },
    { label: "Expertise", href: "#courses" },
    { label: "Leadership", href: "#leadership" },
    { label: "Memberships", href: "#memberships" },
    { label: "Contact", href: "#contact" }
  ];

  return (
    <footer className="site-footer">
      <div className="footer-content">

        <div className="footer-main">
          <div className="footer-identity">
            <span className="footer-eyebrow">
              ACADEMIC PROFILE & PROFESSIONAL PORTFOLIO
            </span>

            <h2>Dr. S. Radha Rammohan</h2>

            <p>
              Academic leadership, research and professional contributions.
            </p>
          </div>

          <div className="footer-navigation">
            <span className="footer-label">EXPLORE</span>

            <div className="footer-links">
              {footerLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} Dr. S. Radha Rammohan. All rights reserved.</p>
          <a href="#home" className="footer-back-top">
            Back to top ↑
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
