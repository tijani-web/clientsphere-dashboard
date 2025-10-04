import React, { useContext } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { AppContext } from './DashboardWrapper'
import '../styles/cards.css'

function ChartWrapper() {
  const { projects } = useContext(AppContext)

  // Prepare monthly earnings data
  const monthlyEarnings = Array.from({ length: 12 }, (_, i) => {
    const month = new Date()
    month.setMonth(month.getMonth() - (11 - i))
    const monthKey = month.toLocaleString('default', { month: 'short' })
    
    const earnings = projects
      .filter(project => {
        const projectMonth = new Date(project.deadline)
        return projectMonth.getMonth() === month.getMonth() && 
               projectMonth.getFullYear() === month.getFullYear()
      })
      .reduce((sum, project) => sum + project.budget, 0)

    return { name: monthKey, earnings }
  })

  // Prepare status distribution data
  const statusData = projects.reduce((acc, project) => {
    const existing = acc.find(item => item.name === project.status)
    if (existing) {
      existing.value += 1
    } else {
      acc.push({ name: project.status, value: 1 })
    }
    return acc
  }, [])

  const COLORS = ['#10b981', '#f59e0b', '#ef4444']

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip" style={{
          backgroundColor: 'var(--surface)',
          padding: '10px',
          border: '1px solid var(--bg)',
          borderRadius: 'var(--radius)',
          boxShadow: 'var(--shadow)'
        }}>
          <p style={{ margin: 0, fontWeight: 600 }}>{`${label}`}</p>
          <p style={{ margin: 0, color: 'var(--primary)' }}>
            {`Earnings: $${payload[0].value.toLocaleString()}`}
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="charts-grid">
      <div className="chart-card">
        <h3 className="card-title">Monthly Earnings</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={monthlyEarnings}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--muted)" />
            <XAxis 
              dataKey="name" 
              stroke="var(--text)"
              fontSize={12}
            />
            <YAxis 
              stroke="var(--text)"
              fontSize={12}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar 
              dataKey="earnings" 
              fill="var(--primary)" 
              radius={[4, 4, 0, 0]} 
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-card">
        <h3 className="card-title">Project Status</h3>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={statusData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {statusData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default ChartWrapper