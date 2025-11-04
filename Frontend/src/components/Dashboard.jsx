import React, { useState, useEffect } from 'react'

const Dashboard = () => {
  const [stats, setStats] = useState([
    { id: 1, value: 45, label: 'Active Interns', icon: 'users' },
    { id: 2, value: 78, label: 'Completion Rate', icon: 'chart-line' },
    { id: 3, value: 32, label: 'Certificates Issued', icon: 'certificate' }
  ])

  // Add useEffect for real-time updates if needed

  return (
    <section id="dashboard" className="dashboard">
      <div className="container">
        <h2>Faculty Dashboard</h2>
        <div className="dashboard-stats">
          {stats.map(stat => (
            <StatCard key={stat.id} stat={stat} />
          ))}
        </div>
        {/* ... rest of dashboard content */}
      </div>
    </section>
  )
}

const StatCard = ({ stat }) => (
  <div className="stat-card">
    <i className={`fas fa-${stat.icon}`}></i>
    <div>
      <h3>{stat.value}</h3>
      <p>{stat.label}</p>
    </div>
  </div>
)

export default Dashboard