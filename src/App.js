import React, { useState } from 'react';
import './App.css';
import LandingPage from './components/LandingPage';
import LoginSignupPage from './components/LoginSignupPage';
import MainDashboard from './components/MainDashboard';
import ConductorDashboard from './components/ConductorDashboard';
import AboutUs from './components/AboutUs';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState('passenger');

  const handleLogin = (type = 'passenger') => {
    setIsLoggedIn(true);
    setUserType(type);
    if (type === 'conductor') {
      setCurrentPage('conductor-dashboard');
    } else {
      setCurrentPage('dashboard');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserType('passenger');
    setCurrentPage('landing');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onLoginClick={() => setCurrentPage('login')} />;
      case 'login':
        return <LoginSignupPage onLoginSuccess={handleLogin} onBack={() => setCurrentPage('landing')} />;
      case 'dashboard':
        return <MainDashboard onAboutClick={() => setCurrentPage('about')} onLogout={handleLogout} />;
      case 'conductor-dashboard':
        return <ConductorDashboard onBack={() => setCurrentPage('dashboard')} onLogout={handleLogout} />;
      case 'about':
        return <AboutUs onBack={() => setCurrentPage(userType === 'conductor' ? 'conductor-dashboard' : 'dashboard')} />;
      default:
        return <LandingPage onLoginClick={() => setCurrentPage('login')} />;
    }
  };

  return (
    <div className="App">
      {renderPage()}
    </div>
  );
}

export default App;
