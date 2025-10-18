// src/components/Header.js
import React, { useState } from 'react';

function Header() {
    const [isNavActive, setIsNavActive] = useState(false);

    const handleLinkClick = (e, targetId) => {
        e.preventDefault();
        const target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        setIsNavActive(false);
    };

    return (
        <header>
            <nav className="navbar">
                <div className="nav-container">
                    <div className="nav-logo">
                        <i className="fas fa-graduation-cap"></i>
                        <span>InternBridge</span>
                    </div>
                    <ul className={`nav-menu ${isNavActive ? 'active' : ''}`}>
                        <li><a href="#home" className="nav-link" onClick={(e) => handleLinkClick(e, '#home')}>Home</a></li>
                        <li><a href="#recommendations" className="nav-link" onClick={(e) => handleLinkClick(e, '#recommendations')}>AI Recommendations</a></li>
                        <li><a href="#marketplace" className="nav-link" onClick={(e) => handleLinkClick(e, '#marketplace')}>Marketplace</a></li>
                        <li><a href="#certificates" className="nav-link" onClick={(e) => handleLinkClick(e, '#certificates')}>Certificates</a></li>
                        <li><a href="#courses" className="nav-link" onClick={(e) => handleLinkClick(e, '#courses')}>Bridge Courses</a></li>
                        <li><a href="#dashboard" className="nav-link" onClick={(e) => handleLinkClick(e, '#dashboard')}>Dashboard</a></li>
                    </ul>
                    <div className="nav-toggle" onClick={() => setIsNavActive(!isNavActive)}>
                        <span className="bar"></span>
                        <span className="bar"></span>
                        <span className="bar"></span>
                    </div>
                </div>
            </nav>
        </header>
    );
}

export default Header;
