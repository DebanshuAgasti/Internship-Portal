// src/components/Marketplace.js
import React from 'react';

function Marketplace() {
    const filterMarketplace = (e) => {
        console.log(`Filtering by ${e.target.name}: ${e.target.value}`);
    };

    return (
        <section id="marketplace" className="marketplace-section">
            <div className="container">
                <h2>Gig-Based Internship Marketplace</h2>
                <div className="filters">
                    <select className="filter-select" name="category" onChange={filterMarketplace}>
                        <option value="all">All Categories</option>
                        <option value="web-dev">Web Development</option>
                        <option value="design">Graphic Design</option>
                        <option value="writing">Content Writing</option>
                    </select>
                    <select className="filter-select" name="duration" onChange={filterMarketplace}>
                        <option value="all">All Durations</option>
                        <option value="short">Short-term (1-2 weeks)</option>
                        <option value="medium">Medium-term (1 month)</option>
                    </select>
                </div>
                <div className="marketplace-grid">
                    {/* Example Card */}
                    <div className="marketplace-card">
                        <h3>Urgent: Need a Landing Page UI</h3>
                        <p><strong>Company:</strong> Design Studio Pro</p>
                        <p><strong>Duration:</strong> 2 weeks</p>
                        <div className="reward">
                            <i className="fas fa-coins"></i> 150 Coins Reward
                        </div>
                    </div>
                    {/* Add more cards as needed */}
                </div>
            </div>
        </section>
    );
}

export default Marketplace;
