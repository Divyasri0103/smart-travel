import React from 'react';
import './LandingPage.css';

const LandingPage = ({ onLoginClick }) => {
  return (
    <div className="landing-page">
      {/* Header with Logo */}
      <header className="landing-header">
        <div className="logo-container">
          <div className="bus-logo">🚌</div>
          <h1 className="site-title">Smart Travel</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="landing-main">
        {/* Animated Bus */}
        <div className="bus-animation-container">
          <div className="animated-bus">
            <div className="bus-front">
              <div className="bus-grille"></div>
            </div>
            <div className="bus-headlights"></div>
            <div className="bus-indicator"></div>
            <div className="bus-body">
              <div className="bus-text">T.S.R.T.C</div>
              <div className="bus-route">DSNR</div>
              <div className="bus-windows">
                <div className="window"></div>
                <div className="window"></div>
                <div className="window"></div>
                <div className="window"></div>
                <div className="window"></div>
                <div className="window"></div>
                <div className="window"></div>
                <div className="window"></div>
                <div className="window"></div>
                <div className="window"></div>
              </div>
              <div className="bus-door"></div>
            </div>
            <div className="bus-wheels">
              <div className="wheel"></div>
              <div className="wheel"></div>
            </div>
            <div className="bus-smoke">
              <div className="smoke puff1"></div>
              <div className="smoke puff2"></div>
              <div className="smoke puff3"></div>
            </div>
          </div>
        </div>

        {/* Welcome Text */}
        <div className="welcome-content">
          <h2 className="welcome-title">Welcome to Smart Travel</h2>
          <p className="welcome-subtitle">
            Track buses in real-time, get notifications, and enjoy a seamless travel experience
          </p>
        </div>

        {/* Login Button */}
        <div className="login-section">
          <button className="login-button" onClick={onLoginClick}>
            <span className="button-text">Get Started</span>
            <div className="button-shine"></div>
          </button>
        </div>
      </main>

      {/* Background Elements */}
      <div className="background-elements">
        <div className="floating-shape shape1"></div>
        <div className="floating-shape shape2"></div>
        <div className="floating-shape shape3"></div>
      </div>
    </div>
  );
};

export default LandingPage;