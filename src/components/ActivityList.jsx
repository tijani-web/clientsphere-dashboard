import React, { useContext } from 'react'
import { MessageSquare, Edit, DollarSign, Calendar } from 'lucide-react'
import { AppContext } from './DashboardWrapper'
import { formatRelativeTime } from '../utils/format'

function ActivityList() {
  const { activities } = useContext(AppContext)

  const getActivityIcon = (type) => {
    switch (type) {
      case 'comment': return MessageSquare
      case 'update': return Edit
      case 'payment': return DollarSign
      case 'create': return Calendar
      default: return MessageSquare
    }
  }

  const recentActivities = activities
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(0, 6)

  return (
    <div className="activity-card">
      <h3 className="card-title">Recent Activity</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {recentActivities.map((activity) => {
          const Icon = getActivityIcon(activity.type)
          
          return (
            <div key={activity.id} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'var(--bg)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Icon size={16} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '14px', marginBottom: '2px' }}>
                  {activity.text}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--muted)' }}>
                  {formatRelativeTime(activity.timestamp)} • By {activity.user}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default ActivityList