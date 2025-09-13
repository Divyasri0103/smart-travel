import React, { useState } from 'react';
import CommonHeader from './CommonHeader';
import './EmergencyAlerts.css';

const EmergencyAlerts = ({ onBack }) => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      user: 'System',
      message: 'Welcome to Emergency Alerts! Report any bus delays or emergencies here.',
      timestamp: new Date().toLocaleTimeString(),
      type: 'system'
    },
    {
      id: 2,
      user: 'Conductor AP01-001',
      message: 'Bus AP01-001 delayed by 15 minutes due to traffic near Kodada',
      timestamp: '10:30 AM',
      type: 'delay'
    },
    {
      id: 3,
      user: 'Passenger',
      message: 'Bus AP01-003 has stopped for 12 minutes at Rajahmundry. Is this normal?',
      timestamp: '10:25 AM',
      type: 'emergency'
    }
  ]);

  const handleSendMessage = () => {
    if (!message.trim()) return;

    const newMessage = {
      id: messages.length + 1,
      user: 'You',
      message: message.trim(),
      timestamp: new Date().toLocaleTimeString(),
      type: 'user'
    };

    setMessages([...messages, newMessage]);
    setMessage('');

    // Simulate system response for emergency keywords
    if (message.toLowerCase().includes('emergency') || message.toLowerCase().includes('help')) {
      setTimeout(() => {
        const systemResponse = {
          id: messages.length + 2,
          user: 'System',
          message: 'Emergency reported! We have notified the nearest conductor and emergency services.',
          timestamp: new Date().toLocaleTimeString(),
          type: 'emergency-response'
        };
        setMessages(prev => [...prev, systemResponse]);
      }, 2000);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const getMessageTypeClass = (type) => {
    switch (type) {
      case 'system': return 'system-message';
      case 'delay': return 'delay-message';
      case 'emergency': return 'emergency-message';
      case 'emergency-response': return 'emergency-response-message';
      case 'user': return 'user-message';
      default: return 'user-message';
    }
  };

  const getMessageIcon = (type) => {
    switch (type) {
      case 'system': return 'ℹ️';
      case 'delay': return '⏰';
      case 'emergency': return '🚨';
      case 'emergency-response': return '✅';
      case 'user': return '👤';
      default: return '👤';
    }
  };

  return (
    <div className="emergency-alerts-page">
      <CommonHeader 
        title="Emergency Alerts & Chat" 
        onBack={onBack}
      />
      
      <main className="alerts-main">
        <div className="alerts-container">
          <div className="alerts-header">
            <h2 className="alerts-title">Emergency Communication</h2>
            <p className="alerts-subtitle">Report delays, emergencies, or get real-time updates from conductors</p>
          </div>

          <div className="chat-section">
            <div className="chat-messages">
              {messages.map((msg) => (
                <div key={msg.id} className={`message ${getMessageTypeClass(msg.type)}`}>
                  <div className="message-header">
                    <span className="message-icon">{getMessageIcon(msg.type)}</span>
                    <span className="message-user">{msg.user}</span>
                    <span className="message-time">{msg.timestamp}</span>
                  </div>
                  <div className="message-content">{msg.message}</div>
                </div>
              ))}
            </div>

            <div className="chat-input">
              <div className="input-container">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message here... (Press Enter to send)"
                  className="message-input"
                  rows="3"
                />
                <button 
                  className="send-button"
                  onClick={handleSendMessage}
                  disabled={!message.trim()}
                >
                  Send
                </button>
              </div>
            </div>
          </div>

          <div className="emergency-info">
            <h3>Emergency Guidelines</h3>
            <div className="info-cards">
              <div className="info-card">
                <div className="info-icon">🚨</div>
                <div className="info-content">
                  <h4>Medical Emergency</h4>
                  <p>Report immediately for medical assistance</p>
                </div>
              </div>
              <div className="info-card">
                <div className="info-icon">⏰</div>
                <div className="info-content">
                  <h4>Bus Delays</h4>
                  <p>Report delays over 10 minutes</p>
                </div>
              </div>
              <div className="info-card">
                <div className="info-icon">🛣️</div>
                <div className="info-content">
                  <h4>Route Issues</h4>
                  <p>Report road closures or detours</p>
                </div>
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

export default EmergencyAlerts;
