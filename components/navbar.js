import React from 'react';
import '../styles/navbar.css';
import { Link } from 'react-router-dom';

function Navbar({ userType }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-light py-3 px-4 shadow-sm" style={{ backgroundColor: '#A67C00' }}>
      <div className="container-fluid">
        <Link className="navbar-brand d-flex align-items-center" to={userType === 'admin' ? "/admin_dashboard" : "/user_dashboard"}>
          <img src="/logo.png" alt="Logo" width="48" className="me-2" />
          <span className="h4 mb-0" style={{ color: '#FFF8E7' }}>SLIDO</span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-3">
            <li className="nav-item">
              <Link className="nav-link" to="/predavanja" style={{ color: '#FFF8E7' }}>Predavanja</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/pitanja" style={{ color: '#FFF8E7' }}>Pitanja</Link>
            </li>
          </ul>
          <div className="d-flex">
            <Link className="btn btn-outline-light me-2" to="/signin">Login</Link>
            <Link className="btn btn-light" to="/signup">Sign Up</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
