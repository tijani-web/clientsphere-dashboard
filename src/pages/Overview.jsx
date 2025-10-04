import React from 'react'
import { FolderOpen, DollarSign, Calendar } from 'lucide-react'
import StatCard from '../components/StatCard'
import ChartWrapper from '../components/ChartWrapper'
import ActivityList from '../components/ActivityList'
import { formatCurrency } from '../utils/format'

function Overview() {
  // These would be calculated from actual data in a real app
  const stats = [
    {
      title: 'Total Projects',
      value: '12',
      delta: 8,
      icon: FolderOpen
    },
    {
      title: 'Total Earnings',
      value: formatCurrency(45200),
      delta: 12,
      icon: DollarSign
    },
    {
      title: 'Tasks Due Soon',
      value: '3',
      delta: -5,
      icon: Calendar
    }
  ]

  return (
    <div className="container">
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <StatCard
            key={index}
            title={stat.title}
            value={stat.value}
            delta={stat.delta}
            icon={stat.icon}
          />
        ))}
      </div>

      <ChartWrapper />

      <div className="cards-grid">
        <ActivityList />
      </div>
    </div>
  )
}

export default Overview