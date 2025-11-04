import React, { useState } from 'react'

const Marketplace = () => {
  const [categoryFilter, setCategoryFilter] = useState('All Categories')
  const [durationFilter, setDurationFilter] = useState('All Durations')

  const gigs = [
    {
      id: 1,
      title: 'UI/UX Design Sprint',
      company: 'Design Studio Pro',
      duration: '2 weeks',
      type: 'Short Gig',
      reward: '150 points',
      skills: ['Figma', 'Prototyping']
    },
    {
      id: 2,
      title: 'Python Automation Task',
      company: 'AutoTech Solutions',
      duration: '1 week',
      type: 'Micro Gig',
      reward: '75 points',
      skills: ['Python', 'Selenium']
    },
    {
      id: 3,
      title: 'Social Media Campaign',
      company: 'BrandBoost Inc',
      duration: '3 weeks',
      type: 'Short Gig',
      reward: '120 points',
      skills: ['Marketing', 'Content Creation']
    },
    {
      id: 4,
      title: 'Data Entry Project',
      company: 'DataFlow Corp',
      duration: '2 weeks',
      type: 'Micro Gig',
      reward: '80 points',
      skills: ['Excel', 'Data Management']
    }
  ]

  const handleApply = (gigTitle) => {
    alert(`Application submitted for: ${gigTitle}\n\nYou will receive a confirmation email shortly.`)
  }

  return (
    <section id="marketplace" className="marketplace">
      <div className="container">
        <h2>Internship Marketplace</h2>
        
        <div className="marketplace-filters">
          <select 
            className="filter-select"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option>All Categories</option>
            <option>Technology</option>
            <option>Marketing</option>
            <option>Design</option>
          </select>
          
          <select 
            className="filter-select"
            value={durationFilter}
            onChange={(e) => setDurationFilter(e.target.value)}
          >
            <option>All Durations</option>
            <option>Short Gigs (1-4 weeks)</option>
            <option>Medium (1-3 months)</option>
            <option>Long term (3+ months)</option>
          </select>
        </div>
        
        <div className="marketplace-grid">
          {gigs.map(gig => (
            <MarketplaceCard 
              key={gig.id} 
              gig={gig} 
              onApply={handleApply}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

const MarketplaceCard = ({ gig, onApply }) => {
  return (
    <div className="marketplace-card">
      <div className="card-header">
        <h4>{gig.title}</h4>
        <span className="gig-type">{gig.type}</span>
      </div>
      <p><strong>Company:</strong> {gig.company}</p>
      <p><strong>Duration:</strong> {gig.duration}</p>
      <p><strong>Coins Reward:</strong> {gig.reward}</p>
      
      <div className="gig-skills">
        {gig.skills.map((skill, index) => (
          <span key={index} className="skill-tag">{skill}</span>
        ))}
      </div>
      
      <button 
        className="btn btn-primary"
        onClick={() => onApply(gig.title)}
      >
        Apply Now
      </button>
    </div>
  )
}

export default Marketplace