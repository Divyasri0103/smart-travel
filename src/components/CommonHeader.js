import React from 'react';
import './CommonHeader.css';

const CommonHeader = ({ title, onBack, showBackButton = true }) => {
  return (
    <header className="common-header">
      <div className="header-content">
        {showBackButton && (
          <button className="back-button" onClick={onBack}>
            <span className="back-icon">←</span>
            <span className="back-text">Back</span>
            <div className="back-shine"></div>
          </button>
        )}
        <div className="header-center">
          <div className="logo-container">
            <div className="bus-logo">🚌</div>
            <h1 className="site-title">Smart Travel</h1>
          </div>
          <h2 className="page-title">{title}</h2>
        </div>
        <div className="header-right">
          <div className="header-decoration"></div>
        </div>
      </div>
    </header>
  );
};

export default CommonHeader;
