import React, { useState } from 'react';
import CommonHeader from './CommonHeader';
import './SeatAvailability.css';

const SeatAvailability = ({ onBack }) => {
  const [searchType, setSearchType] = useState('bus-number');
  const [searchQuery, setSearchQuery] = useState({ busNumber: '', from: '', to: '' });
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  // Mock database with seat availability
  const seatDatabase = [
    { id: 1, busNumber: 'AP01-001', from: 'Hyderabad', to: 'Vijayawada', totalSeats: 50, availableSeats: 12, conductorStatus: 'Online', lastUpdate: '2 mins ago' },
    { id: 2, busNumber: 'AP01-002', from: 'Vijayawada', to: 'Hyderabad', totalSeats: 50, availableSeats: 8, conductorStatus: 'Online', lastUpdate: '1 min ago' },
    { id: 3, busNumber: 'AP01-003', from: 'Hyderabad', to: 'Visakhapatnam', totalSeats: 50, availableSeats: 15, conductorStatus: 'Online', lastUpdate: '3 mins ago' },
    { id: 4, busNumber: 'AP01-004', from: 'Visakhapatnam', to: 'Hyderabad', totalSeats: 50, availableSeats: 20, conductorStatus: 'Offline', lastUpdate: '10 mins ago' },
    { id: 5, busNumber: 'AP01-005', from: 'Hyderabad', to: 'Tirupati', totalSeats: 50, availableSeats: 5, conductorStatus: 'Online', lastUpdate: '1 min ago' },
    { id: 6, busNumber: 'AP01-006', from: 'Tirupati', to: 'Hyderabad', totalSeats: 50, availableSeats: 22, conductorStatus: 'Online', lastUpdate: '2 mins ago' },
    { id: 7, busNumber: 'AP01-007', from: 'Hyderabad', to: 'Warangal', totalSeats: 50, availableSeats: 18, conductorStatus: 'Online', lastUpdate: '1 min ago' },
    { id: 8, busNumber: 'AP01-008', from: 'Warangal', to: 'Hyderabad', totalSeats: 50, availableSeats: 14, conductorStatus: 'Online', lastUpdate: '2 mins ago' },
    { id: 9, busNumber: 'AP01-009', from: 'Hyderabad', to: 'Kurnool', totalSeats: 50, availableSeats: 7, conductorStatus: 'Offline', lastUpdate: '15 mins ago' },
    { id: 10, busNumber: 'AP01-010', from: 'Kurnool', to: 'Hyderabad', totalSeats: 50, availableSeats: 16, conductorStatus: 'Online', lastUpdate: '1 min ago' }
  ];

  const handleInputChange = (field, value) => {
    setSearchQuery({
      ...searchQuery,
      [field]: value
    });
  };

  const handleSearch = () => {
    if (searchType === 'bus-number') {
      if (!searchQuery.busNumber.trim()) {
        alert('Please enter a bus number');
        return;
      }
    } else {
      if (!searchQuery.from.trim() || !searchQuery.to.trim()) {
        alert('Please enter both source and destination');
        return;
      }
    }

    setIsSearching(true);
    
    setTimeout(() => {
      let results = [];
      if (searchType === 'bus-number') {
        results = seatDatabase.filter(bus => 
          bus.busNumber.toLowerCase().includes(searchQuery.busNumber.toLowerCase())
        );
      } else {
        results = seatDatabase.filter(bus => 
          bus.from.toLowerCase().includes(searchQuery.from.toLowerCase()) &&
          bus.to.toLowerCase().includes(searchQuery.to.toLowerCase())
        );
      }
      setSearchResults(results);
      setIsSearching(false);
    }, 1000);
  };

  const getAvailabilityColor = (available, total) => {
    const percentage = (available / total) * 100;
    if (percentage > 50) return '#4CAF50';
    if (percentage > 25) return '#FF9800';
    return '#F44336';
  };

  const getAvailabilityText = (available, total) => {
    const percentage = (available / total) * 100;
    if (percentage > 50) return 'Good Availability';
    if (percentage > 25) return 'Limited Seats';
    return 'Almost Full';
  };

  return (
    <div className="seat-availability-page">
      <CommonHeader 
        title="Seat Availability Check" 
        onBack={onBack}
      />
      
      <main className="search-main">
        <div className="search-container">
          <div className="search-section">
            <h2 className="search-title">Check Seat Availability</h2>
            <p className="search-subtitle">Search by bus number or route to check real-time seat availability</p>
            
            <div className="search-type-toggle">
              <button 
                className={`toggle-btn ${searchType === 'bus-number' ? 'active' : ''}`}
                onClick={() => setSearchType('bus-number')}
              >
                By Bus Number
              </button>
              <button 
                className={`toggle-btn ${searchType === 'route' ? 'active' : ''}`}
                onClick={() => setSearchType('route')}
              >
                By Route
              </button>
            </div>

            <div className="search-box">
              {searchType === 'bus-number' ? (
                <div className="search-input-container">
                  <input
                    type="text"
                    placeholder="Enter bus number (e.g., AP01-001)"
                    value={searchQuery.busNumber}
                    onChange={(e) => handleInputChange('busNumber', e.target.value)}
                    className="search-input"
                  />
                  <div className="search-icon">🔍</div>
                </div>
              ) : (
                <div className="search-inputs">
                  <div className="input-group">
                    <label>From</label>
                    <input
                      type="text"
                      placeholder="Enter source city"
                      value={searchQuery.from}
                      onChange={(e) => handleInputChange('from', e.target.value)}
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
                      className="search-input"
                    />
                  </div>
                </div>
              )}
              
              <button 
                className="search-button"
                onClick={handleSearch}
                disabled={isSearching}
              >
                {isSearching ? (
                  <div className="loading-spinner"></div>
                ) : (
                  'Check Availability'
                )}
              </button>
            </div>
          </div>

          {searchResults.length > 0 && (
            <div className="results-section">
              <h3 className="results-title">
                Seat Availability Results ({searchResults.length} found)
              </h3>
              <div className="results-grid">
                {searchResults.map((bus) => (
                  <div key={bus.id} className="seat-card">
                    <div className="card-header">
                      <div className="bus-number">{bus.busNumber}</div>
                      <div className={`conductor-status ${bus.conductorStatus.toLowerCase()}`}>
                        {bus.conductorStatus === 'Online' ? '🟢' : '🔴'} Conductor {bus.conductorStatus}
                      </div>
                    </div>
                    
                    <div className="route-info">
                      <div className="route-text">{bus.from} → {bus.to}</div>
                      <div className="last-update">Last updated: {bus.lastUpdate}</div>
                    </div>
                    
                    <div className="seat-availability">
                      <div className="availability-header">
                        <h4>Seat Availability</h4>
                        <span 
                          className="availability-status"
                          style={{ color: getAvailabilityColor(bus.availableSeats, bus.totalSeats) }}
                        >
                          {getAvailabilityText(bus.availableSeats, bus.totalSeats)}
                        </span>
                      </div>
                      
                      <div className="seat-counter">
                        <div className="available-seats">
                          <span className="seat-number">{bus.availableSeats}</span>
                          <span className="seat-label">Available</span>
                        </div>
                        <div className="total-seats">
                          <span className="seat-number">{bus.totalSeats}</span>
                          <span className="seat-label">Total</span>
                        </div>
                      </div>
                      
                      <div className="seat-bar">
                        <div 
                          className="seat-fill"
                          style={{ 
                            width: `${(bus.availableSeats / bus.totalSeats) * 100}%`,
                            backgroundColor: getAvailabilityColor(bus.availableSeats, bus.totalSeats)
                          }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="card-actions">
                      <button className="book-button">Book Now</button>
                      <button className="refresh-button">Refresh</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {searchResults.length === 0 && (searchQuery.busNumber || (searchQuery.from && searchQuery.to)) && !isSearching && (
            <div className="no-results">
              <div className="no-results-icon">💺</div>
              <h3>No buses found</h3>
              <p>No buses found matching your search criteria. Please check and try again.</p>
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

export default SeatAvailability;
