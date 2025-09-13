import React, { useState } from 'react';
import './LoginSignupPage.css';

const LoginSignupPage = ({ onLoginSuccess, onBack }) => {
  const [activeForm, setActiveForm] = useState('login');
  const [userType, setUserType] = useState('passenger'); // 'passenger' or 'conductor'
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    phone: '',
    conductorId: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (userType === 'conductor') {
      if (formData.conductorId && formData.password) {
        onLoginSuccess(userType);
      } else {
        alert('Please fill in all fields');
      }
    } else {
      if (formData.email && formData.password) {
        onLoginSuccess(userType);
      } else {
        alert('Please fill in all fields');
      }
    }
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (userType === 'conductor') {
      if (formData.conductorId && formData.password && formData.name && formData.phone) {
        if (formData.password === formData.confirmPassword) {
          onLoginSuccess(userType);
        } else {
          alert('Passwords do not match');
        }
      } else {
        alert('Please fill in all fields');
      }
    } else {
      if (formData.email && formData.password && formData.name && formData.phone) {
        if (formData.password === formData.confirmPassword) {
          onLoginSuccess(userType);
        } else {
          alert('Passwords do not match');
        }
      } else {
        alert('Please fill in all fields');
      }
    }
  };

  return (
    <div className="login-signup-page">
      <header className="page-header">
        <button className="back-button" onClick={onBack}>← Back</button>
        <h1 className="page-title">Smart Travel</h1>
      </header>

      <main className="page-main">
        <div className="user-type-container">
          <h3>Select User Type</h3>
          <div className="user-type-buttons">
            <button 
              className={`user-type-button ${userType === 'passenger' ? 'active' : ''}`}
              onClick={() => setUserType('passenger')}
            >
              <span className="user-icon">👤</span>
              Passenger
            </button>
            <button 
              className={`user-type-button ${userType === 'conductor' ? 'active' : ''}`}
              onClick={() => setUserType('conductor')}
            >
              <span className="user-icon">🚌</span>
              Conductor
            </button>
          </div>
        </div>

        <div className="toggle-container">
          <button 
            className={`toggle-button ${activeForm === 'login' ? 'active' : ''}`}
            onClick={() => setActiveForm('login')}
          >
            Login
          </button>
          <button 
            className={`toggle-button ${activeForm === 'signup' ? 'active' : ''}`}
            onClick={() => setActiveForm('signup')}
          >
            Sign Up
          </button>
        </div>

        <div className="form-container">
          {activeForm === 'login' ? (
            <form className="auth-form login-form" onSubmit={handleLogin}>
              <h2 className="form-title">Welcome Back!</h2>
              {userType === 'conductor' ? (
                <div className="input-group">
                  <label htmlFor="conductorId">Conductor ID</label>
                  <input type="text" id="conductorId" name="conductorId" value={formData.conductorId} onChange={handleInputChange} placeholder="Enter your conductor ID" required />
                </div>
              ) : (
                <div className="input-group">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="Enter your email" required />
                </div>
              )}
              <div className="input-group">
                <label htmlFor="password">Password</label>
                <input type="password" id="password" name="password" value={formData.password} onChange={handleInputChange} placeholder="Enter your password" required />
              </div>
              <button type="submit" className="submit-button">Login</button>
            </form>
          ) : (
            <form className="auth-form signup-form" onSubmit={handleSignup}>
              <h2 className="form-title">Create Account</h2>
              <div className="input-group">
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} placeholder="Enter your full name" required />
              </div>
              {userType === 'conductor' ? (
                <div className="input-group">
                  <label htmlFor="conductorId">Conductor ID</label>
                  <input type="text" id="conductorId" name="conductorId" value={formData.conductorId} onChange={handleInputChange} placeholder="Enter your conductor ID" required />
                </div>
              ) : (
                <div className="input-group">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="Enter your email" required />
                </div>
              )}
              <div className="input-group">
                <label htmlFor="phone">Phone Number</label>
                <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="Enter your phone number" required />
              </div>
              <div className="input-group">
                <label htmlFor="password">Password</label>
                <input type="password" id="password" name="password" value={formData.password} onChange={handleInputChange} placeholder="Create a password" required />
              </div>
              <div className="input-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input type="password" id="confirmPassword" name="confirmPassword" value={formData.confirmPassword} onChange={handleInputChange} placeholder="Confirm your password" required />
              </div>
              <button type="submit" className="submit-button">Sign Up</button>
            </form>
          )}
        </div>
      </main>
    </div>
  );
};

export default LoginSignupPage;