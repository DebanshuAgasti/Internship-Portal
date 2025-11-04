import React from 'react'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>InternBridge</h3>
            <p>Connecting students with meaningful internship opportunities through AI and blockchain technology.</p>
          </div>
          
          <div className="footer-section">
            <h4>Features</h4>
            <ul>
              <li>AI Recommendations</li>
              <li>Blockchain Certificates</li>
              <li>Mentorship Dashboard</li>
              <li>Skill Courses</li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact</h4>
            <p>Email: support@internbridge.com</p>
            <p>Phone: +91 98765 43210</p>
          </div>
          
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="#"><i className="fab fa-linkedin"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 InternBridge. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer