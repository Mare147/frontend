import React from "react";
import "../styles/footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p className="footer-text">© 2025 Slido. Sva prava zadržana.</p>
        <div className="footer-links">
          <a href="/about">O nama</a>
          <a href="/contact">Kontakt</a>
          <a href="/privacy">Privatnost</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
