import React, { useState } from 'react';
import CommonHeader from './CommonHeader';
import './ShareYourStop.css';

const ShareYourStop = ({ onBack }) => {
  const [busNumber, setBusNumber] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedBus, setSelectedBus] = useState(null);
  const [selectedStop, setSelectedStop] = useState('');
  const [showStops, setShowStops] = useState(false);

  // Mock database with bus routes and their stops
  const busDatabase = [
    {
      id: 1,
      busNumber: 'AP01-001',
      route: 'Hyderabad to Vijayawada',
      stops: [
        'Hyderabad Central Bus Station',
        'Secunderabad Junction',
        'Uppal Bus Stop',
        'LB Nagar Bus Stop',
        'Nagole Bus Stop',
        'Ghatkesar Bus Stop',
        'Suryapet Bus Stop',
        'Kodad Bus Stop',
        'Nalgonda Bus Stop',
        'Miryalaguda Bus Stop',
        'Nandigama Bus Stop',
        'Vijayawada Central Bus Station'
      ],
      currentLocation: 'Ghatkesar Bus Stop'
    },
    {
      id: 2,
      busNumber: 'AP01-002',
      route: 'Vijayawada to Hyderabad',
      stops: [
        'Vijayawada Central Bus Station',
        'Nandigama Bus Stop',
        'Miryalaguda Bus Stop',
        'Nalgonda Bus Stop',
        'Kodad Bus Stop',
        'Suryapet Bus Stop',
        'Ghatkesar Bus Stop',
        'Nagole Bus Stop',
        'LB Nagar Bus Stop',
        'Uppal Bus Stop',
        'Secunderabad Junction',
        'Hyderabad Central Bus Station'
      ],
      currentLocation: 'Suryapet Bus Stop'
    },
    {
      id: 3,
      busNumber: 'AP01-003',
      route: 'Hyderabad to Visakhapatnam',
      stops: [
        'Hyderabad Central Bus Station',
        'Secunderabad Junction',
        'Uppal Bus Stop',
        'LB Nagar Bus Stop',
        'Nagole Bus Stop',
        'Ghatkesar Bus Stop',
        'Suryapet Bus Stop',
        'Kodad Bus Stop',
        'Nalgonda Bus Stop',
        'Miryalaguda Bus Stop',
        'Khammam Bus Stop',
        'Rajahmundry Bus Stop',
        'Eluru Bus Stop',
        'Vijayawada Bus Stop',
        'Guntur Bus Stop',
        'Visakhapatnam Central Bus Station'
      ],
      currentLocation: 'Rajahmundry Bus Stop'
    },
    {
      id: 4,
      busNumber: 'AP01-004',
      route: 'Visakhapatnam to Hyderabad',
      stops: [
        'Visakhapatnam Central Bus Station',
        'Guntur Bus Stop',
        'Vijayawada Bus Stop',
        'Eluru Bus Stop',
        'Rajahmundry Bus Stop',
        'Khammam Bus Stop',
        'Miryalaguda Bus Stop',
        'Nalgonda Bus Stop',
        'Kodad Bus Stop',
        'Suryapet Bus Stop',
        'Ghatkesar Bus Stop',
        'Nagole Bus Stop',
        'LB Nagar Bus Stop',
        'Uppal Bus Stop',
        'Secunderabad Junction',
        'Hyderabad Central Bus Station'
      ],
      currentLocation: 'Eluru Bus Stop'
    },
    {
      id: 5,
      busNumber: 'AP01-005',
      route: 'Hyderabad to Tirupati',
      stops: [
        'Hyderabad Central Bus Station',
        'Secunderabad Junction',
        'Uppal Bus Stop',
        'LB Nagar Bus Stop',
        'Nagole Bus Stop',
        'Ghatkesar Bus Stop',
        'Suryapet Bus Stop',
        'Kodad Bus Stop',
        'Nalgonda Bus Stop',
        'Miryalaguda Bus Stop',
        'Khammam Bus Stop',
        'Rajahmundry Bus Stop',
        'Eluru Bus Stop',
        'Vijayawada Bus Stop',
        'Guntur Bus Stop',
        'Nellore Bus Stop',
        'Tirupati Central Bus Station'
      ],
      currentLocation: 'Guntur Bus Stop'
    },
    {
      id: 6,
      busNumber: 'AP01-006',
      route: 'Tirupati to Hyderabad',
      stops: [
        'Tirupati Central Bus Station',
        'Nellore Bus Stop',
        'Guntur Bus Stop',
        'Vijayawada Bus Stop',
        'Eluru Bus Stop',
        'Rajahmundry Bus Stop',
        'Khammam Bus Stop',
        'Miryalaguda Bus Stop',
        'Nalgonda Bus Stop',
        'Kodad Bus Stop',
        'Suryapet Bus Stop',
        'Ghatkesar Bus Stop',
        'Nagole Bus Stop',
        'LB Nagar Bus Stop',
        'Uppal Bus Stop',
        'Secunderabad Junction',
        'Hyderabad Central Bus Station'
      ],
      currentLocation: 'Nellore Bus Stop'
    }
  ];

  const handleBusSearch = () => {
    if (!busNumber.trim()) {
      alert('Please enter a bus number');
      return;
    }

    setIsSearching(true);
    
    setTimeout(() => {
      const results = busDatabase.filter(bus => 
        bus.busNumber.toLowerCase().includes(busNumber.toLowerCase())
      );
      setSearchResults(results);
      setIsSearching(false);
    }, 1000);
  };

  const handleSelectBus = (bus) => {
    setSelectedBus(bus);
    setShowStops(true);
    setSelectedStop('');
  };

  const handleStopSelection = (stop) => {
    setSelectedStop(stop);
  };

  const handleShareStop = () => {
    if (!selectedStop) {
      alert('Please select your current stop');
      return;
    }

    alert(`Stop shared successfully!\n\nBus: ${selectedBus.busNumber}\nRoute: ${selectedBus.route}\nYour Current Stop: ${selectedStop}\n\nOther users can now see your location!`);
    
    // Reset form
    setShowStops(false);
    setSelectedBus(null);
    setSelectedStop('');
    setBusNumber('');
    setSearchResults([]);
  };

  return (
    <div className="share-stop-page">
      <CommonHeader 
        title="Share Your Stop" 
        onBack={onBack}
      />
      
      <main className="search-main">
        <div className="search-container">
          {!showStops ? (
            <>
              <div className="search-section">
                <h2 className="search-title">Share Your Current Stop</h2>
                <p className="search-subtitle">Let other users know where you are on your bus journey</p>
                
                <div className="info-card">
                  <div className="info-content">
                    <h3>📍 How it works</h3>
                    <ul>
                      <li>Search for your bus by bus number</li>
                      <li>Select your current stop from the route</li>
                      <li>Share your location with other passengers</li>
                      <li>Help others track the bus progress</li>
                    </ul>
                  </div>
                </div>

                <div className="search-box">
                  <div className="input-group">
                    <label>Bus Number</label>
                    <input
                      type="text"
                      placeholder="Enter bus number (e.g., AP01-001)"
                      value={busNumber}
                      onChange={(e) => setBusNumber(e.target.value)}
                      className="search-input"
                    />
                  </div>
                  
                  <button 
                    className="search-button"
                    onClick={handleBusSearch}
                    disabled={isSearching}
                  >
                    {isSearching ? (
                      <div className="loading-spinner"></div>
                    ) : (
                      'Find Bus Route'
                    )}
                  </button>
                </div>
              </div>

              {searchResults.length > 0 && (
                <div className="results-section">
                  <h3 className="results-title">
                    Available Bus Routes ({searchResults.length} found)
                  </h3>
                  <div className="results-grid">
                    {searchResults.map((bus) => (
                      <div key={bus.id} className="route-card">
                        <div className="route-header">
                          <div className="bus-number">{bus.busNumber}</div>
                          <div className="current-location">📍 {bus.currentLocation}</div>
                        </div>
                        
                        <div className="route-info">
                          <div className="route-text">{bus.route}</div>
                          <div className="stops-count">{bus.stops.length} stops</div>
                        </div>
                        
                        <div className="route-stops-preview">
                          <div className="stops-preview">
                            <span className="start-stop">{bus.stops[0]}</span>
                            <span className="stops-dots">...</span>
                            <span className="end-stop">{bus.stops[bus.stops.length - 1]}</span>
                          </div>
                        </div>
                        
                        <button 
                          className="select-route-button"
                          onClick={() => handleSelectBus(bus)}
                        >
                          Select This Bus
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {searchResults.length === 0 && busNumber && !isSearching && (
                <div className="no-results">
                  <div className="no-results-icon">🚌</div>
                  <h3>No bus found</h3>
                  <p>No bus found with number "{busNumber}". Please check the bus number and try again.</p>
                </div>
              )}
            </>
          ) : (
            <div className="stops-section">
              <h2 className="stops-title">Select Your Current Stop</h2>
              <p className="stops-subtitle">Choose where you are currently located on the bus route</p>
              
              <div className="selected-bus-info">
                <h3>Selected Bus</h3>
                <div className="bus-summary">
                  <span className="bus-number">{selectedBus.busNumber}</span>
                  <span className="route-text">{selectedBus.route}</span>
                </div>
              </div>

              <div className="stops-list">
                <h3>All Stops on This Route</h3>
                <div className="stops-container">
                  {selectedBus.stops.map((stop, index) => (
                    <div key={index} className="stop-item">
                      <input
                        type="radio"
                        id={`stop-${index}`}
                        name="currentStop"
                        value={stop}
                        checked={selectedStop === stop}
                        onChange={() => handleStopSelection(stop)}
                        className="stop-radio"
                      />
                      <label htmlFor={`stop-${index}`} className="stop-label">
                        <div className="stop-number">{index + 1}</div>
                        <div className="stop-name">{stop}</div>
                        {stop === selectedBus.currentLocation && (
                          <div className="current-indicator">📍 Current Location</div>
                        )}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="share-actions">
                <button 
                  className="back-button"
                  onClick={() => setShowStops(false)}
                >
                  Back to Search
                </button>
                <button 
                  className="share-button"
                  onClick={handleShareStop}
                  disabled={!selectedStop}
                >
                  Share My Stop
                </button>
              </div>
            </div>
          )}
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

export default ShareYourStop;
