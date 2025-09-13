import React, { useState } from 'react';
import './MainDashboard.css';
import SearchByBusNumber from './SearchByBusNumber';
import SearchByRoute from './SearchByRoute';
import SeatAvailability from './SeatAvailability';
import ShareYourStop from './ShareYourStop';
import EmergencyAlerts from './EmergencyAlerts';
import Feedback from './Feedback';

const MainDashboard = ({ onAboutClick, onLogout }) => {
  const [currentView, setCurrentView] = useState('dashboard');

  const handleFeatureClick = (featureId) => {
    switch (featureId) {
      case 1:
        setCurrentView('search-bus-number');
        break;
      case 2:
        setCurrentView('search-route');
        break;
      case 3:
        setCurrentView('seat-availability');
        break;
      case 4:
        setCurrentView('share-your-stop');
        break;
      case 5:
        setCurrentView('emergency-alerts');
        break;
      case 6:
        setCurrentView('feedback');
        break;
      default:
        break;
    }
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
  };

  const features = [
    {
      id: 1,
      title: 'Search by Bus Number',
      icon: '🔍',
      description: 'Find your bus quickly using bus number',
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      id: 2,
      title: 'Source to Destination',
      icon: '🗺️',
      description: 'Plan your journey from source to destination',
      color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      id: 3,
      title: 'Seat Availability',
      icon: '💺',
      description: 'Check real-time seat availability',
      color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      id: 4,
      title: 'Share Your Stop',
      icon: '📍',
      description: 'Share your current bus stop location',
      color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    },
    {
      id: 5,
      title: 'Emergency Alerts',
      icon: '🚨',
      description: 'Get emergency notifications and updates',
      color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    },
    {
      id: 6,
      title: 'Feedback',
      icon: '💬',
      description: 'Share your feedback and suggestions',
      color: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
    }
  ];

  // Render different views based on currentView state
  if (currentView === 'search-bus-number') {
    return <SearchByBusNumber onBack={handleBackToDashboard} />;
  }
  if (currentView === 'search-route') {
    return <SearchByRoute onBack={handleBackToDashboard} />;
  }
  if (currentView === 'seat-availability') {
    return <SeatAvailability onBack={handleBackToDashboard} />;
  }
  if (currentView === 'share-your-stop') {
    return <ShareYourStop onBack={handleBackToDashboard} />;
  }
  if (currentView === 'emergency-alerts') {
    return <EmergencyAlerts onBack={handleBackToDashboard} />;
  }
  if (currentView === 'feedback') {
    return <Feedback onBack={handleBackToDashboard} />;
  }

  return (
    <div className="main-dashboard">
      <header className="dashboard-header">
        <div className="header-left">
          <div className="logo-container">
            <div className="bus-logo">🚌</div>
            <h1 className="site-title">Smart Travel</h1>
          </div>
        </div>
        <div className="header-right">
          <button className="about-button" onClick={onAboutClick}>About Us</button>
          <button className="logout-button" onClick={onLogout}>Logout</button>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="welcome-section">
          <h2 className="welcome-title">Welcome to Smart Travel Dashboard</h2>
          <p className="welcome-subtitle">Choose from the options below to manage your travel experience</p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div 
              key={feature.id} 
              className="feature-card"
              style={{ '--delay': `${index * 0.1}s` }}
              onClick={() => handleFeatureClick(feature.id)}
            >
              <div className="card-inner">
                <div className="card-icon" style={{ background: feature.color }}>
                  {feature.icon}
                </div>
                <h3 className="card-title">{feature.title}</h3>
                <p className="card-description">{feature.description}</p>
                <div className="card-hover-effect"></div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <div className="background-elements">
        <div className="floating-shape shape1"></div>
        <div className="floating-shape shape2"></div>
        <div className="floating-shape shape3"></div>
        <div className="floating-shape shape4"></div>
      </div>
    </div>
  );
};

export default MainDashboard;
