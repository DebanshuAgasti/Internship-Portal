import React from 'react'

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
      </div>
      
      <div className="hero-container">
        <div className="hero-main">
          <div className="hero-left">
            <div className="hero-badge">
              <i className="fas fa-star"></i>
              <span>India's #1 Internship Platform</span>
            </div>
            <h1>Transform Your Career with <span className="text-gradient">AI-Powered</span> Internships</h1>
            <p className="hero-description">
              Connect with top companies, get AI recommendations, and earn blockchain certificates.
            </p>
            
            <div className="hero-buttons">
              <button className="btn btn-primary">
                <i className="fas fa-rocket"></i>
                Start Your Journey
              </button>
              <button className="btn btn-secondary">
                <i className="fas fa-play"></i>
                Watch Demo
              </button>
            </div>
          </div>
          
          <div className="hero-right">
            <div className="hero-visual-grid">
              <FeatureCard
                icon="brain"
                title="AI Matching"
                type="progress"
                progress={85}
                iconClass="ai-icon"
              />
              
              <FeatureCard
                icon="shield-alt"
                title="Blockchain Verified"
                type="verified"
                iconClass="blockchain-icon"
              />
              
              <FeatureCard
                icon="chart-line"
                title="Skill Bridge"
                type="skills"
                skills={['React', 'Python']}
                iconClass="skill-icon"
              />
              
              <FeatureCard
                icon="briefcase"
                title="Marketplace"
                type="gigs"
                gigCount="500+"
                iconClass="marketplace-icon"
              />
            </div>
          </div>
        </div>
        
        <div className="hero-bottom">
          <div className="hero-stats">
            <Stat number="10K+" label="Students" />
            <Stat number="500+" label="Companies" />
            <Stat number="95%" label="Success" />
          </div>
          
          <div className="hero-features">
            <Feature icon="check-circle" text="Free to Join" />
            <Feature icon="star" text="Top Rated" />
            <Feature icon="certificate" text="Certified" />
          </div>
        </div>
      </div>
    </section>
  )
}

const FeatureCard = ({ icon, title, type, progress, skills, gigCount, iconClass }) => (
  <div className="feature-card">
    <div className={`card-icon ${iconClass}`}>
      <i className={`fas fa-${icon}`}></i>
    </div>
    <h4>{title}</h4>
    
    {type === 'progress' && (
      <div className="progress-mini">
        <div className="progress-fill-mini" style={{ width: `${progress}%` }}></div>
      </div>
    )}
    
    {type === 'verified' && (
      <div className="verified-badge">
        <i className="fas fa-check"></i>
        <span>Verified</span>
      </div>
    )}
    
    {type === 'skills' && (
      <div className="skill-tags-mini">
        {skills.map((skill, index) => (
          <span key={index} className="skill-tag-mini">{skill}</span>
        ))}
      </div>
    )}
    
    {type === 'gigs' && (
      <div className="gig-indicator">
        <span>{gigCount} Gigs</span>
      </div>
    )}
  </div>
)

const Stat = ({ number, label }) => (
  <div className="stat">
    <span className="stat-number">{number}</span>
    <span className="stat-label">{label}</span>
  </div>
)

const Feature = ({ icon, text }) => (
  <div className="feature">
    <i className={`fas fa-${icon}`}></i>
    <span>{text}</span>
  </div>
)

export default Hero