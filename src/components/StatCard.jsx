import React from 'react'

function StatCard({ title, value, delta, icon: Icon }) {
  return (
    <div className="stat-card">
      <div className="stat-icon">
        <Icon />
      </div>
      <div className="stat-content">
        <div className="stat-value">{value}</div>
        <div className="stat-label">{title}</div>
        {delta && (
          <div className={`stat-delta ${delta > 0 ? 'positive' : 'negative'}`}>
            {delta > 0 ? '+' : ''}{delta}%
          </div>
        )}
      </div>
    </div>
  )
}

export default StatCard