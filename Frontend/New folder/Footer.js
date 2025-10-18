// src/components/Footer.js
import React from 'react';

function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer className="footer">
            <div className="container">
                <p>&copy; {year} InternBridge. All Rights Reserved.</p>
                <div className="social-links">
                    <a href="#!"><i className="fab fa-twitter"></i></a>
                    <a href="#!"><i className="fab fa-linkedin-in"></i></a>
                    <a href="#!"><i className="fab fa-github"></i></a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
