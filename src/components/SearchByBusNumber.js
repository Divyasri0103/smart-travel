import React, { useState } from 'react';
import CommonHeader from './CommonHeader';
import './SearchByBusNumber.css';

const SearchByBusNumber = ({ onBack }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  // Mock database with bus numbers and their locations
  const busDatabase = [
    { id: 1, busNumber: 'AP01-001', route: 'Hyderabad to Vijayawada', currentLocation: 'Kodada', status: 'On Time', eta: '15 mins', seats: 12 },
    { id: 2, busNumber: 'AP01-002', route: 'Vijayawada to Hyderabad', currentLocation: 'Guntur', status: 'Delayed', eta: '25 mins', seats: 8 },
    { id: 3, busNumber: 'AP01-003', route: 'Hyderabad to Visakhapatnam', currentLocation: 'Rajahmundry', status: 'On Time', eta: '10 mins', seats: 15 },
    { id: 4, busNumber: 'AP01-004', route: 'Visakhapatnam to Hyderabad', currentLocation: 'Vizianagaram', status: 'On Time', eta: '5 mins', seats: 20 },
    { id: 5, busNumber: 'AP01-005', route: 'Hyderabad to Tirupati', currentLocation: 'Kadapa', status: 'Delayed', eta: '30 mins', seats: 5 },
    { id: 6, busNumber: 'AP01-006', route: 'Tirupati to Hyderabad', currentLocation: 'Chittoor', status: 'On Time', eta: '18 mins', seats: 22 },
    { id: 7, busNumber: 'AP01-007', route: 'Hyderabad to Warangal', currentLocation: 'Suryapet', status: 'On Time', eta: '12 mins', seats: 18 },
    { id: 8, busNumber: 'AP01-008', route: 'Warangal to Hyderabad', currentLocation: 'Jangaon', status: 'On Time', eta: '8 mins', seats: 14 },
    { id: 9, busNumber: 'AP01-009', route: 'Hyderabad to Kurnool', currentLocation: 'Mahabubnagar', status: 'Delayed', eta: '35 mins', seats: 7 },
    { id: 10, busNumber: 'AP01-010', route: 'Kurnool to Hyderabad', currentLocation: 'Nandyal', status: 'On Time', eta: '22 mins', seats: 16 }
  ];

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      alert('Please enter a bus number to search');
      return;
    }

    setIsSearching(true);
    
    // Simulate API call delay
    setTimeout(() => {
      const results = busDatabase.filter(bus => 
        bus.busNumber.toLowerCase().includes(searchQuery.toLowerCase())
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
    <div className="search-bus-page">
      <CommonHeader 
        title="Search by Bus Number" 
        onBack={onBack}
      />
      
      <main className="search-main">
        <div className="search-container">
          <div className="search-section">
            <h2 className="search-title">Find Your Bus</h2>
            <p className="search-subtitle">Enter the bus number to track its current location and status</p>
            
            <div className="search-box">
              <div className="search-input-container">
                <input
                  type="text"
                  placeholder="Enter bus number (e.g., AP01-001)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="search-input"
                />
                <div className="search-icon">🔍</div>
              </div>
              <button 
                className="search-button"
                onClick={handleSearch}
                disabled={isSearching}
              >
                {isSearching ? (
                  <div className="loading-spinner"></div>
                ) : (
                  'Search Bus'
                )}
              </button>
            </div>
          </div>

          {searchResults.length > 0 && (
            <div className="results-section">
              <h3 className="results-title">
                Search Results ({searchResults.length} found)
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
                      <div className="route-icon">🛣️</div>
                      <div className="route-text">{bus.route}</div>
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

          {searchResults.length === 0 && searchQuery && !isSearching && (
            <div className="no-results">
              <div className="no-results-icon">🚌</div>
              <h3>No buses found</h3>
              <p>No buses found with the number "{searchQuery}". Please check the bus number and try again.</p>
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

export default SearchByBusNumber;
