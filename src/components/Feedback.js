import React, { useState } from 'react';
import CommonHeader from './CommonHeader';
import './Feedback.css';

const Feedback = ({ onBack }) => {
  const [newFeedback, setNewFeedback] = useState({ name: '', rating: 5, message: '' });
  const [feedbacks, setFeedbacks] = useState([
    {
      id: 1,
      name: 'Rajesh Kumar',
      rating: 5,
      message: 'Excellent service! The bus tracking feature is very helpful. Real-time updates helped me plan my journey perfectly.',
      date: '2024-01-15',
      time: '10:30 AM'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      rating: 4,
      message: 'Good app overall. The seat availability feature is accurate. Would love to see more bus routes added.',
      date: '2024-01-14',
      time: '2:15 PM'
    },
    {
      id: 3,
      name: 'Amit Singh',
      rating: 5,
      message: 'Amazing experience! The emergency alerts feature is very useful. Keep up the great work!',
      date: '2024-01-13',
      time: '9:45 AM'
    },
    {
      id: 4,
      name: 'Sneha Patel',
      rating: 3,
      message: 'App is good but sometimes the location tracking is not accurate. Please improve GPS accuracy.',
      date: '2024-01-12',
      time: '4:20 PM'
    },
    {
      id: 5,
      name: 'Vikram Reddy',
      rating: 5,
      message: 'Best bus tracking app I have used! The parcel service feature is very convenient. Highly recommended!',
      date: '2024-01-11',
      time: '11:10 AM'
    }
  ]);

  const handleInputChange = (field, value) => {
    setNewFeedback({
      ...newFeedback,
      [field]: value
    });
  };

  const handleSubmitFeedback = (e) => {
    e.preventDefault();
    if (!newFeedback.name.trim() || !newFeedback.message.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    const feedback = {
      id: feedbacks.length + 1,
      name: newFeedback.name.trim(),
      rating: newFeedback.rating,
      message: newFeedback.message.trim(),
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString()
    };

    setFeedbacks([feedback, ...feedbacks]);
    setNewFeedback({ name: '', rating: 5, message: '' });
    alert('Thank you for your feedback!');
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span key={index} className={`star ${index < rating ? 'filled' : ''}`}>
        ⭐
      </span>
    ));
  };

  const getRatingText = (rating) => {
    switch (rating) {
      case 5: return 'Excellent';
      case 4: return 'Very Good';
      case 3: return 'Good';
      case 2: return 'Fair';
      case 1: return 'Poor';
      default: return 'Good';
    }
  };

  const getRatingColor = (rating) => {
    switch (rating) {
      case 5: return '#4CAF50';
      case 4: return '#8BC34A';
      case 3: return '#FFC107';
      case 2: return '#FF9800';
      case 1: return '#F44336';
      default: return '#FFC107';
    }
  };

  return (
    <div className="feedback-page">
      <CommonHeader 
        title="Feedback & Reviews" 
        onBack={onBack}
      />
      
      <main className="feedback-main">
        <div className="feedback-container">
          <div className="feedback-header">
            <h2 className="feedback-title">Share Your Experience</h2>
            <p className="feedback-subtitle">Help us improve by sharing your feedback about our services</p>
          </div>

          <div className="feedback-sections">
            {/* New Feedback Form */}
            <div className="new-feedback-section">
              <h3 className="section-title">Write a Review</h3>
              <form onSubmit={handleSubmitFeedback} className="feedback-form">
                <div className="form-group">
                  <label htmlFor="name">Your Name *</label>
                  <input
                    type="text"
                    id="name"
                    value={newFeedback.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Enter your name"
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Rating *</label>
                  <div className="rating-input">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        className={`star-button ${newFeedback.rating >= star ? 'selected' : ''}`}
                        onClick={() => handleInputChange('rating', star)}
                      >
                        ⭐
                      </button>
                    ))}
                    <span className="rating-text">
                      {getRatingText(newFeedback.rating)}
                    </span>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Your Feedback *</label>
                  <textarea
                    id="message"
                    value={newFeedback.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    placeholder="Share your experience with our services..."
                    className="form-textarea"
                    rows="4"
                    required
                  />
                </div>

                <button type="submit" className="submit-button">
                  Submit Feedback
                </button>
              </form>
            </div>

            {/* Existing Feedbacks */}
            <div className="existing-feedbacks-section">
              <h3 className="section-title">Recent Reviews</h3>
              <div className="feedbacks-list">
                {feedbacks.map((feedback) => (
                  <div key={feedback.id} className="feedback-card">
                    <div className="feedback-header-card">
                      <div className="user-info">
                        <div className="user-avatar">
                          {feedback.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="user-details">
                          <h4 className="user-name">{feedback.name}</h4>
                          <div className="feedback-meta">
                            <span className="feedback-date">{feedback.date}</span>
                            <span className="feedback-time">{feedback.time}</span>
                          </div>
                        </div>
                      </div>
                      <div className="feedback-rating">
                        <div className="stars">
                          {renderStars(feedback.rating)}
                        </div>
                        <span 
                          className="rating-label"
                          style={{ color: getRatingColor(feedback.rating) }}
                        >
                          {getRatingText(feedback.rating)}
                        </span>
                      </div>
                    </div>
                    <div className="feedback-message">
                      {feedback.message}
                    </div>
                  </div>
                ))}
              </div>
            </div>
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

export default Feedback;
