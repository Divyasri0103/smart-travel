import React, { useState } from 'react';
import CommonHeader from './CommonHeader';
import './PlaceOrder.css';

const PlaceOrder = ({ onBack }) => {
  const [searchQuery, setSearchQuery] = useState({ from: '', to: '' });
  const [parcelDetails, setParcelDetails] = useState({ item: '', weight: '', description: '' });
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedBus, setSelectedBus] = useState(null);
  const [showParcelForm, setShowParcelForm] = useState(false);

  // Mock database with routes and distances
  const routeDatabase = [
    { id: 1, busNumber: 'AP01-001', from: 'Hyderabad', to: 'Vijayawada', distance: 280, duration: '4h 30m', baseRate: 10 },
    { id: 2, busNumber: 'AP01-002', from: 'Vijayawada', to: 'Hyderabad', distance: 280, duration: '4h 30m', baseRate: 10 },
    { id: 3, busNumber: 'AP01-003', from: 'Hyderabad', to: 'Visakhapatnam', distance: 620, duration: '8h 15m', baseRate: 10 },
    { id: 4, busNumber: 'AP01-004', from: 'Visakhapatnam', to: 'Hyderabad', distance: 620, duration: '8h 15m', baseRate: 10 },
    { id: 5, busNumber: 'AP01-005', from: 'Hyderabad', to: 'Tirupati', distance: 550, duration: '7h 45m', baseRate: 10 },
    { id: 6, busNumber: 'AP01-006', from: 'Tirupati', to: 'Hyderabad', distance: 550, duration: '7h 45m', baseRate: 10 },
    { id: 7, busNumber: 'AP01-007', from: 'Hyderabad', to: 'Warangal', distance: 150, duration: '2h 30m', baseRate: 10 },
    { id: 8, busNumber: 'AP01-008', from: 'Warangal', to: 'Hyderabad', distance: 150, duration: '2h 30m', baseRate: 10 },
    { id: 9, busNumber: 'AP01-009', from: 'Hyderabad', to: 'Kurnool', distance: 200, duration: '3h 15m', baseRate: 10 },
    { id: 10, busNumber: 'AP01-010', from: 'Kurnool', to: 'Hyderabad', distance: 200, duration: '3h 15m', baseRate: 10 }
  ];

  const handleInputChange = (field, value) => {
    setSearchQuery({
      ...searchQuery,
      [field]: value
    });
  };

  const handleParcelChange = (field, value) => {
    setParcelDetails({
      ...parcelDetails,
      [field]: value
    });
  };

  const handleSearch = () => {
    if (!searchQuery.from.trim() || !searchQuery.to.trim()) {
      alert('Please enter both source and destination');
      return;
    }

    setIsSearching(true);
    
    setTimeout(() => {
      const results = routeDatabase.filter(bus => 
        bus.from.toLowerCase().includes(searchQuery.from.toLowerCase()) &&
        bus.to.toLowerCase().includes(searchQuery.to.toLowerCase())
      );
      setSearchResults(results);
      setIsSearching(false);
    }, 1000);
  };

  const calculatePrice = (bus, weight) => {
    const weightNum = parseFloat(weight) || 0;
    const basePrice = bus.baseRate * weightNum; // ₹10 per kg
    const distanceMultiplier = Math.ceil(bus.distance / 100); // Additional charge per 100km
    const distancePrice = distanceMultiplier * 5; // ₹5 per 100km
    const totalPrice = basePrice + distancePrice;
    return {
      basePrice,
      distancePrice,
      totalPrice,
      breakdown: {
        weight: `${weightNum}kg × ₹${bus.baseRate} = ₹${basePrice}`,
        distance: `${bus.distance}km (${distanceMultiplier} × 100km) × ₹5 = ₹${distancePrice}`,
        total: `Total: ₹${totalPrice}`
      }
    };
  };

  const handleSelectBus = (bus) => {
    setSelectedBus(bus);
    setShowParcelForm(true);
  };

  const handlePlaceOrder = () => {
    if (!parcelDetails.item || !parcelDetails.weight) {
      alert('Please fill in all parcel details');
      return;
    }

    const price = calculatePrice(selectedBus, parcelDetails.weight);
    alert(`Order placed successfully!\n\nParcel: ${parcelDetails.item}\nWeight: ${parcelDetails.weight}kg\nRoute: ${selectedBus.from} to ${selectedBus.to}\nTotal Cost: ₹${price.totalPrice}`);
    
    // Reset form
    setShowParcelForm(false);
    setSelectedBus(null);
    setParcelDetails({ item: '', weight: '', description: '' });
  };

  return (
    <div className="place-order-page">
      <CommonHeader 
        title="Parcel Service - Place Order" 
        onBack={onBack}
      />
      
      <main className="search-main">
        <div className="search-container">
          {!showParcelForm ? (
            <>
              <div className="search-section">
                <h2 className="search-title">Parcel Delivery Service</h2>
                <p className="search-subtitle">Send your parcels safely with our bus delivery service</p>
                
                <div className="pricing-info">
                  <div className="pricing-card">
                    <h3>💰 Pricing</h3>
                    <ul>
                      <li>₹10 per kg base rate</li>
                      <li>₹5 per 100km distance charge</li>
                      <li>Safe and reliable delivery</li>
                    </ul>
                  </div>
                </div>

                <div className="search-box">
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
                  
                  <button 
                    className="search-button"
                    onClick={handleSearch}
                    disabled={isSearching}
                  >
                    {isSearching ? (
                      <div className="loading-spinner"></div>
                    ) : (
                      'Find Delivery Routes'
                    )}
                  </button>
                </div>
              </div>

              {searchResults.length > 0 && (
                <div className="results-section">
                  <h3 className="results-title">
                    Available Delivery Routes ({searchResults.length} found)
                  </h3>
                  <div className="results-grid">
                    {searchResults.map((bus) => (
                      <div key={bus.id} className="route-card">
                        <div className="route-header">
                          <div className="bus-number">{bus.busNumber}</div>
                          <div className="route-distance">{bus.distance} km</div>
                        </div>
                        
                        <div className="route-info">
                          <div className="route-text">{bus.from} → {bus.to}</div>
                          <div className="route-duration">Duration: {bus.duration}</div>
                        </div>
                        
                        <div className="pricing-preview">
                          <div className="price-item">
                            <span>Base Rate:</span>
                            <span>₹{bus.baseRate}/kg</span>
                          </div>
                          <div className="price-item">
                            <span>Distance Charge:</span>
                            <span>₹5/100km</span>
                          </div>
                        </div>
                        
                        <button 
                          className="select-route-button"
                          onClick={() => handleSelectBus(bus)}
                        >
                          Select This Route
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {searchResults.length === 0 && searchQuery.from && searchQuery.to && !isSearching && (
                <div className="no-results">
                  <div className="no-results-icon">📦</div>
                  <h3>No delivery routes found</h3>
                  <p>No buses found for the route "{searchQuery.from}" to "{searchQuery.to}". Please check the cities and try again.</p>
                </div>
              )}
            </>
          ) : (
            <div className="parcel-form-section">
              <h2 className="form-title">Parcel Details</h2>
              <p className="form-subtitle">Fill in your parcel information for delivery</p>
              
              <div className="selected-route">
                <h3>Selected Route</h3>
                <div className="route-summary">
                  <span className="bus-number">{selectedBus.busNumber}</span>
                  <span className="route-text">{selectedBus.from} → {selectedBus.to}</span>
                  <span className="route-distance">{selectedBus.distance} km</span>
                </div>
              </div>

              <div className="parcel-form">
                <div className="form-group">
                  <label>Parcel Item *</label>
                  <input
                    type="text"
                    placeholder="e.g., Documents, Electronics, Clothes"
                    value={parcelDetails.item}
                    onChange={(e) => handleParcelChange('item', e.target.value)}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label>Weight (kg) *</label>
                  <input
                    type="number"
                    placeholder="Enter weight in kg"
                    value={parcelDetails.weight}
                    onChange={(e) => handleParcelChange('weight', e.target.value)}
                    className="form-input"
                    min="0.1"
                    step="0.1"
                  />
                </div>

                <div className="form-group">
                  <label>Description (Optional)</label>
                  <textarea
                    placeholder="Additional details about your parcel"
                    value={parcelDetails.description}
                    onChange={(e) => handleParcelChange('description', e.target.value)}
                    className="form-textarea"
                    rows="3"
                  />
                </div>

                {parcelDetails.weight && (
                  <div className="price-calculation">
                    <h3>Price Calculation</h3>
                    {(() => {
                      const price = calculatePrice(selectedBus, parcelDetails.weight);
                      return (
                        <div className="price-breakdown">
                          <div className="price-item">
                            <span>Weight Cost:</span>
                            <span>{price.breakdown.weight}</span>
                          </div>
                          <div className="price-item">
                            <span>Distance Cost:</span>
                            <span>{price.breakdown.distance}</span>
                          </div>
                          <div className="price-total">
                            <span>Total Cost:</span>
                            <span>₹{price.totalPrice}</span>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                )}

                <div className="form-actions">
                  <button 
                    className="back-button"
                    onClick={() => setShowParcelForm(false)}
                  >
                    Back to Routes
                  </button>
                  <button 
                    className="place-order-button"
                    onClick={handlePlaceOrder}
                    disabled={!parcelDetails.item || !parcelDetails.weight}
                  >
                    Place Order
                  </button>
                </div>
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

export default PlaceOrder;
