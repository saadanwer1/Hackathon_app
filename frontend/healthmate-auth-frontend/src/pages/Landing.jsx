import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/landing.css";

export default function Landing() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleUploadClick = () => {
    const token = localStorage.getItem("hm_token");
    if (!token) {
      // Step 1: Agar user logged-in nahi hai to login page par bhej do.
      alert("Report upload karne ke liye login ya signup karein.");
      navigate("/login");
    } else {
      // Step 3: Agar user logged-in hai to naye page par bhej do.
      navigate("/manage-reports");
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="landing-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-logo">🩺 HealthMate</div>
        <div
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#features" onClick={closeMenu}>
            Features
          </a>
          <a href="#ai" onClick={closeMenu}>
            AI Insights
          </a>
          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>
          <button
            className="nav-btn"
            onClick={() => {
              closeMenu();
              navigate("/login");
            }}
          >
            Login
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="fade-in">Your Smart Health Companion</h1>
          <p className="fade-in delay-1">
            Track your health, upload medical reports, and get instant AI-driven
            analysis — all in one place.
          </p>
          <button className="hero-btn bounce" onClick={handleUploadClick}>
            Upload Report
          </button>
        </div>
        <div className="hero-image slide-in">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2966/2966488.png"
            alt="Health Illustration"
          />
        </div>
      </section>

      {/* --- Baaki page ka code waisa hi rahega --- */}

      {/* Features Section */}
      <section id="features" className="features">
        <h2>Why Choose HealthMate?</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/1077/1077012.png"
              alt="AI"
            />
            <h3>AI-Powered Insights</h3>
            <p>
              Our intelligent model reads your reports and highlights key health
              metrics instantly.
            </p>
          </div>
          <div className="feature-card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3209/3209265.png"
              alt="Tracking"
            />
            <h3>Health Tracking</h3>
            <p>
              Track your vitals, improvements, and trends with an interactive
              timeline and dashboard.
            </p>
          </div>
          <div className="feature-card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/684/684908.png"
              alt="Secure"
            />
            <h3>100% Secure</h3>
            <p>
              All your reports are encrypted and stored securely — privacy is our
              top priority.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact">
        <p>© 2025 HealthMate | All Rights Reserved</p>
      </footer>
    </div>
  );
}