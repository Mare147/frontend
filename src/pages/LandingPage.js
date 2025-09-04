import React from "react";
import "../styles/LandingPage.css";
import { useNavigate } from "react-router-dom";


function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <header className="landing-header">
        <div className="logo-container">
          <img src="logo.png" alt="SLIDO Logo" className="landing-logo" />
          <span className="logo-text">SLIDO</span>
        </div>
        <nav>
          <ul className="landing-nav">
            <li>
              <button className="btn-link" onClick={() => navigate("/signin")}>
                Prijava
              </button>
            </li>
            <li>
              <button className="btn-link" onClick={() => navigate("/signup")}>
                Registracija
              </button>
            </li>
            <li>
              <button className="btn-link" onClick={() => navigate("/userdashboard")}>
                Uđi kao gost
              </button>
            </li>
          </ul>
        </nav>
      </header>

      <main className="landing-main">
        <h1>Dobrodošli na SLIDO</h1>
        <p>Platforma za učenje, predavanja i pitanja.</p>
      </main>

      <footer className="landing-footer">
        <p>© 2025 SLIDO – Sva prava zadržana.</p>
      </footer>
    </div>
  );
}

export default LandingPage;
