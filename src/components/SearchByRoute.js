import React, { useState } from 'react';
import CommonHeader from './CommonHeader';
import './SearchByRoute.css';

const SearchByRoute = ({ onBack }) => {
  const [searchQuery, setSearchQuery] = useState({ from: '', to: '' });
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  // Mock database with routes and their details
  const routeDatabase = [
    { id: 1, busNumber: 'AP01-001', from: 'Hyderabad', to: 'Vijayawada', currentLocation: 'Kodada', status: 'On Time', eta: '15 mins', seats: 12, distance: '280 km', duration: '4h 30m' },
    { id: 2, busNumber: 'AP01-002', from: 'Vijayawada', to: 'Hyderabad', currentLocation: 'Guntur', status: 'Delayed', eta: '25 mins', seats: 8, distance: '280 km', duration: '4h 30m' },
    { id: 3, busNumber: 'AP01-003', from: 'Hyderabad', to: 'Visakhapatnam', currentLocation: 'Rajahmundry', status: 'On Time', eta: '10 mins', seats: 15, distance: '620 km', duration: '8h 15m' },
    { id: 4, busNumber: 'AP01-004', from: 'Visakhapatnam', to: 'Hyderabad', currentLocation: 'Vizianagaram', status: 'On Time', eta: '5 mins', seats: 20, distance: '620 km', duration: '8h 15m' },
    { id: 5, busNumber: 'AP01-005', from: 'Hyderabad', to: 'Tirupati', currentLocation: 'Kadapa', status: 'Delayed', eta: '30 mins', seats: 5, distance: '550 km', duration: '7h 45m' },
    { id: 6, busNumber: 'AP01-006', from: 'Tirupati', to: 'Hyderabad', currentLocation: 'Chittoor', status: 'On Time', eta: '18 mins', seats: 22, distance: '550 km', duration: '7h 45m' },
    { id: 7, busNumber: 'AP01-007', from: 'Hyderabad', to: 'Warangal', currentLocation: 'Suryapet', status: 'On Time', eta: '12 mins', seats: 18, distance: '150 km', duration: '2h 30m' },
    { id: 8, busNumber: 'AP01-008', from: 'Warangal', to: 'Hyderabad', currentLocation: 'Jangaon', status: 'On Time', eta: '8 mins', seats: 14, distance: '150 km', duration: '2h 30m' },
    { id: 9, busNumber: 'AP01-009', from: 'Hyderabad', to: 'Kurnool', currentLocation: 'Mahabubnagar', status: 'Delayed', eta: '35 mins', seats: 7, distance: '200 km', duration: '3h 15m' },
    { id: 10, busNumber: 'AP01-010', from: 'Kurnool', to: 'Hyderabad', currentLocation: 'Nandyal', status: 'On Time', eta: '22 mins', seats: 16, distance: '200 km', duration: '3h 15m' }
  ];

  const handleInputChange = (field, value) => {
    setSearchQuery({
      ...searchQuery,
      [field]: value
    });
  };

  const handleSearch = () => {
    if (!searchQuery.from.trim() || !searchQuery.to.trim()) {
      alert('Please enter both source and destination');
      return;
    }

    setIsSearching(true);
    
    // Simulate API call delay
    setTimeout(() => {
      const results = routeDatabase.filter(bus => 
        bus.from.toLowerCase().includes(searchQuery.from.toLowerCase()) &&
        bus.to.toLowerCase().includes(searchQuery.to.toLowerCase())
      );
      setSearchResults(results);
      setIsSearching(false);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const getStatusColor = (status) => {
    return status === 'On Time' ? '#4CAF50' : '#FF9800';
  };

  const getStatusIcon = (status) => {
    return status === 'On Time' ? '✅' : '⏰';
  };

  return (
    <div className="search-route-page">
      <CommonHeader 
        title="Search by Source to Destination" 
        onBack={onBack}
      />
      
      <main className="search-main">
        <div className="search-container">
          <div className="search-section">
            <h2 className="search-title">Plan Your Journey</h2>
            <p className="search-subtitle">Enter your source and destination to find available buses</p>
            
            <div className="search-box">
              <div className="search-inputs">
                <div className="input-group">
                  <label>From</label>
                  <input
                    type="text"
                    placeholder="Enter source city"
                    value={searchQuery.from}
                    onChange={(e) => handleInputChange('from', e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="search-input"
                  />
                </div>
                <div className="arrow-icon">→</div>
                <div className="input-group">
                  <label>To</label>
                  <input
                    type="text"
                    placeholder="Enter destination city"
                    value={searchQuery.to}
                    onChange={(e) => handleInputChange('to', e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="search-input"
                  />
                </div>
              </div>
              <button 
                className="search-button"
                onClick={handleSearch}
                disabled={isSearching}
              >
                {isSearching ? (
                  <div className="loading-spinner"></div>
                ) : (
                  'Search Buses'
                )}
              </button>
            </div>
          </div>

          {searchResults.length > 0 && (
            <div className="results-section">
              <h3 className="results-title">
                Available Buses ({searchResults.length} found)
              </h3>
              <div className="results-grid">
                {searchResults.map((bus) => (
                  <div key={bus.id} className="bus-card">
                    <div className="bus-header">
                      <div className="bus-number">{bus.busNumber}</div>
                      <div 
                        className="bus-status"
                        style={{ color: getStatusColor(bus.status) }}
                      >
                        {getStatusIcon(bus.status)} {bus.status}
                      </div>
                    </div>
                    
                    <div className="bus-route">
                      <div className="route-info">
                        <div className="route-from">
                          <span className="route-label">From:</span>
                          <span className="route-city">{bus.from}</span>
                        </div>
                        <div className="route-to">
                          <span className="route-label">To:</span>
                          <span className="route-city">{bus.to}</span>
                        </div>
                      </div>
                      <div className="route-details">
                        <div className="distance">📏 {bus.distance}</div>
                        <div className="duration">⏱️ {bus.duration}</div>
                      </div>
                    </div>
                    
                    <div className="bus-location">
                      <div className="location-icon">📍</div>
                      <div className="location-details">
                        <div className="current-location">Current Location: {bus.currentLocation}</div>
                        <div className="eta">ETA: {bus.eta}</div>
                      </div>
                    </div>
                    
                    <div className="bus-info">
                      <div className="seats-info">
                        <span className="seats-icon">💺</span>
                        <span className="seats-text">{bus.seats} seats available</span>
                      </div>
                    </div>
                    
                    <div className="bus-actions">
                      <button className="track-button">Track Bus</button>
                      <button className="book-button">Book Ticket</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {searchResults.length === 0 && searchQuery.from && searchQuery.to && !isSearching && (
            <div className="no-results">
              <div className="no-results-icon">🚌</div>
              <h3>No buses found</h3>
              <p>No buses found for the route "{searchQuery.from}" to "{searchQuery.to}". Please check the cities and try again.</p>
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

export default SearchByRoute;
