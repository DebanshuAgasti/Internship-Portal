// src/components/Dashboard.js
import React, { useState, useEffect } from 'react';

function Dashboard() {
    const [stats, setStats] = useState({
        activeInterns: 12,
        completionRate: 94,
        certsIssued: 25,
    });

    useEffect(() => {
        const interval = setInterval(() => {
            setStats(prev => ({
                ...prev,
                activeInterns: Math.max(10, prev.activeInterns + Math.floor(Math.random() * 3) - 1),
            }));
        }, 30000); // Update every 30 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <section id="dashboard" className="dashboard-section">
            <div className="container">
                <h2>Real-Time Mentorship Dashboard</h2>
                <div className="stats-container">
                    <div className="stat-card">
                        <h3>{stats.activeInterns}</h3>
                        <p>Active Interns</p>
                    </div>
                    <div className="stat-card">
                        <h3>{stats.completionRate}%</h3>
                        <p>Completion Rate</p>
                    </div>
                    <div className="stat-card">
                        <h3>{stats.certsIssued}</h3>
                        <p>Certificates Issued</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Dashboard;
