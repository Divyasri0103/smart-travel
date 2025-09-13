// src/components/Header.js
import React from "react";

const Header = () => {
  return (
    <header className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      {/* Logo */}
      <div className="text-2xl font-bold text-blue-600">MyWebsite</div>

      {/* Navigation Menu */}
      <nav className="space-x-6 hidden md:flex">
        <a href="#home" className="text-gray-700 hover:text-blue-600">Home</a>
        <a href="#about" className="text-gray-700 hover:text-blue-600">About</a>
        <a href="#services" className="text-gray-700 hover:text-blue-600">Services</a>
        <a href="#contact" className="text-gray-700 hover:text-blue-600">Contact</a>
      </nav>

      {/* Button */}
      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
        Get Started
      </button>
    </header>
  );
};

export default Header;
