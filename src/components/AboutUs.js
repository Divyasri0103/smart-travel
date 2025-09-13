import React from 'react';
import './AboutUs.css';

const AboutUs = ({ onBack }) => {
  const busDetails = [
    {
      id: 1,
      name: 'APSRTC Express',
      type: 'Luxury Bus',
      features: ['AC', 'WiFi', 'Charging Points', 'Comfortable Seats'],
      image: '🚌',
      description: 'Premium luxury buses with modern amenities for comfortable long-distance travel.'
    },
    {
      id: 2,
      name: 'APSRTC Deluxe',
      type: 'Semi-Luxury',
      features: ['AC', 'Comfortable Seats', 'Reading Lights'],
      image: '🚌',
      description: 'Semi-luxury buses offering good comfort at affordable prices.'
    },
    {
      id: 3,
      name: 'APSRTC Ordinary',
      type: 'Regular Service',
      features: ['Basic Seating', 'Ventilation', 'Economical'],
      image: '🚌',
      description: 'Regular service buses for short and medium distance travel.'
    }
  ];

  return (
    <div className="about-us-page">
      <header className="about-header">
        <button className="back-button" onClick={onBack}>
          ← Back to Dashboard
        </button>
        <h1 className="page-title">About APSRTC</h1>
      </header>

      <main className="about-main">
        <section className="intro-section">
          <div className="intro-content">
            <h2 className="section-title">Andhra Pradesh State Road Transport Corporation</h2>
            <p className="intro-text">
              APSRTC is one of the largest public transport corporations in India, 
              providing safe, reliable, and affordable bus services across Andhra Pradesh 
              and neighboring states. With our Smart Travel system, we bring real-time 
              tracking and modern technology to enhance your travel experience.
            </p>
          </div>
          <div className="intro-image">
            <div className="map-container">
              <div className="map-placeholder">
                🗺️
                <p>APSRTC Route Map</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bus-types-section">
          <h2 className="section-title">Our Bus Fleet</h2>
          <div className="bus-grid">
            {busDetails.map((bus, index) => (
              <div key={bus.id} className="bus-card" style={{ '--delay': `${index * 0.2}s` }}>
                <div className="bus-image">
                  {bus.image}
                </div>
                <div className="bus-info">
                  <h3 className="bus-name">{bus.name}</h3>
                  <p className="bus-type">{bus.type}</p>
                  <p className="bus-description">{bus.description}</p>
                  <div className="bus-features">
                    {bus.features.map((feature, idx) => (
                      <span key={idx} className="feature-tag">{feature}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="features-section">
          <h2 className="section-title">Smart Travel Features</h2>
          <div className="features-list">
            <div className="feature-item">
              <div className="feature-icon">📍</div>
              <div className="feature-content">
                <h3>Real-time Tracking</h3>
                <p>Track your bus location in real-time with GPS technology</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🔔</div>
              <div className="feature-content">
                <h3>Smart Notifications</h3>
                <p>Get alerts about bus arrival, delays, and route changes</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">📱</div>
              <div className="feature-content">
                <h3>Mobile App</h3>
                <p>Easy-to-use mobile application for all your travel needs</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🎫</div>
              <div className="feature-content">
                <h3>Online Booking</h3>
                <p>Book your tickets online and avoid long queues</p>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section">
          <h2 className="section-title">Contact Information</h2>
          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-icon">📞</div>
              <div className="contact-details">
                <h3>Customer Care</h3>
                <p>1800-425-1234</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">📧</div>
              <div className="contact-details">
                <h3>Email</h3>
                <p>info@apsrtc.gov.in</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">🌐</div>
              <div className="contact-details">
                <h3>Website</h3>
                <p>www.apsrtc.gov.in</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className="background-elements">
        <div className="floating-bus">🚌</div>
        <div className="floating-shape shape1"></div>
        <div className="floating-shape shape2"></div>
        <div className="floating-shape shape3"></div>
      </div>
    </div>
  );
};

export default AboutUs;
