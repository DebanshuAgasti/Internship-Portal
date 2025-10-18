// src/components/Hero.js
import React from 'react';

function Hero() {
    return (
        <section id="home" className="hero">
            <div className="hero-container">
                <div className="hero-content">
                    <h1>Your Journey to a Dream Internship Starts Here</h1>
                    <p>Connect with top companies, get AI-powered recommendations, and earn blockchain-verified certificates.</p>
                    <a href="#recommendations" className="btn btn-primary">Get Started</a>
                </div>
                <div className="hero-image">
                    <img src="https://via.placeholder.com/450" alt="Students collaborating" />
                </div>
            </div>
        </section>
    );
}

export default Hero;
