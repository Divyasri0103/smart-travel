import React, { useState } from 'react';
import CommonHeader from './CommonHeader';
import './ConductorDashboard.css';

const ConductorDashboard = ({ onBack, onLogout }) => {
  const [busDetails, setBusDetails] = useState({
    vehicleNumber: '',
    busNumber: ''
  });
  const [isLocationShared, setIsLocationShared] = useState(false);
  const [isTrackingActive, setIsTrackingActive] = useState(false);
  const [currentLocation, setCurrentLocation] = useState(null);

  const handleInputChange = (field, value) => {
    setBusDetails({
      ...busDetails,
      [field]: value
    });
  };

  const handleStartTracking = () => {
    if (!busDetails.vehicleNumber || !busDetails.busNumber) {
      alert('Please enter both vehicle number and bus number');
      return;
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setIsLocationShared(true);
          setIsTrackingActive(true);
          alert(`Location sharing started!\n\nVehicle: ${busDetails.vehicleNumber}\nBus: ${busDetails.busNumber}\nLocation: ${position.coords.latitude.toFixed(6)}, ${position.coords.longitude.toFixed(6)}`);
        },
        (error) => {
          alert('Location access denied. Please enable location services.');
          console.error('Location error:', error);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        }
      );
    } else {
      alert('Geolocation is not supported by this browser.');
    }
  };

  const handleStopTracking = () => {
    setIsTrackingActive(false);
    setIsLocationShared(false);
    setCurrentLocation(null);
    alert('Location tracking stopped.');
  };

  const handleLogout = () => {
    if (isTrackingActive) {
      const confirmStop = window.confirm('You are currently sharing location. Do you want to stop tracking and logout?');
      if (confirmStop) {
        handleStopTracking();
      } else {
        return;
      }
    }
    onLogout();
  };

  return (
    <div className="conductor-dashboard">
      <CommonHeader 
        title="Conductor Dashboard" 
        onBack={onBack}
      />
      
      <main className="dashboard-main">
        <div className="dashboard-container">
          <div className="welcome-section">
            <h2 className="welcome-title">Conductor Dashboard</h2>
            <p className="welcome-subtitle">Manage your bus tracking and location sharing</p>
          </div>

          <div className="bus-details-section">
            <h3 className="section-title">Bus Information</h3>
            <div className="input-group">
              <label htmlFor="vehicleNumber">Vehicle Number *</label>
              <input
                type="text"
                id="vehicleNumber"
                placeholder="e.g., AP28Z 4823"
                value={busDetails.vehicleNumber}
                onChange={(e) => handleInputChange('vehicleNumber', e.target.value)}
                className="form-input"
                disabled={isTrackingActive}
              />
            </div>
            <div className="input-group">
              <label htmlFor="busNumber">Bus Number *</label>
              <input
                type="text"
                id="busNumber"
                placeholder="e.g., AP01-001"
                value={busDetails.busNumber}
                onChange={(e) => handleInputChange('busNumber', e.target.value)}
                className="form-input"
                disabled={isTrackingActive}
              />
            </div>
          </div>

          <div className="tracking-section">
            <h3 className="section-title">Location Tracking</h3>
            <div className="tracking-status">
              <div className={`status-indicator ${isLocationShared ? 'active' : 'inactive'}`}>
                <div className="status-dot"></div>
                <span className="status-text">
                  {isLocationShared ? 'Location Sharing Active' : 'Location Sharing Inactive'}
                </span>
              </div>
            </div>

            {currentLocation && (
              <div className="location-info">
                <h4>Current Location</h4>
                <div className="location-coords">
                  <span>Latitude: {currentLocation.lat.toFixed(6)}</span>
                  <span>Longitude: {currentLocation.lng.toFixed(6)}</span>
                </div>
              </div>
            )}

            <div className="tracking-actions">
              {!isTrackingActive ? (
                <button 
                  className="start-tracking-btn"
                  onClick={handleStartTracking}
                  disabled={!busDetails.vehicleNumber || !busDetails.busNumber}
                >
                  <span className="btn-icon">📍</span>
                  Start Location Tracking
                </button>
              ) : (
                <button 
                  className="stop-tracking-btn"
                  onClick={handleStopTracking}
                >
                  <span className="btn-icon">⏹️</span>
                  Stop Location Tracking
                </button>
              )}
            </div>
          </div>

          <div className="bus-info-display">
            {isTrackingActive && (
              <div className="active-bus-info">
                <h3>Active Bus Tracking</h3>
                <div className="bus-details-card">
                  <div className="detail-item">
                    <span className="label">Vehicle Number:</span>
                    <span className="value">{busDetails.vehicleNumber}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Bus Number:</span>
                    <span className="value">{busDetails.busNumber}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Status:</span>
                    <span className="value status-active">🟢 Tracking Active</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="dashboard-actions">
            <button 
              className="logout-btn"
              onClick={handleLogout}
            >
              <span className="btn-icon">🚪</span>
              Logout
            </button>
          </div>
        </div>
      </main>

      <div className="background-elements">
        <div className="floating-bus">🚌</div>
        <div className="floating-shape shape1"></div>
        <div className="floating-shape shape2"></div>
      </div>
    </div>
  );
};

export default ConductorDashboard;
