import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* About Section */}
        <div className="footer-section about">
          <h3>About Crane Management System</h3>
          <p>
            Efficiently manage crane rentals, track operations, and generate reports with our powerful platform.
            We are dedicated to simplifying crane management for businesses.
          </p>
        </div>

        {/* Contact Section */}
        <div className="footer-section contact">
          <h3>Contact Us</h3>
          <p><i className="fas fa-phone"></i> +91 9112941109</p>
          <p><i className="fas fa-envelope"></i> support@cranesystem.com</p>
          <p><i className="fas fa-map-marker-alt"></i> Pune, Maharashtra, India</p>
        </div>

        {/* Quick Links Section */}
        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
           
          </ul>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Crane Management System. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
