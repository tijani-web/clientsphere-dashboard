import React, { useContext, useEffect, useRef } from 'react'
import { Bell, Check } from 'lucide-react'
import { AppContext } from './DashboardWrapper'
import { formatRelativeTime } from '../utils/format'

function NotificationDropdown({ onClose }) {
  const { notifications, markNotificationsAsRead } = useContext(AppContext)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        onClose()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [onClose])

  const recentNotifications = notifications
    .sort((a, b) => new Date(b.time) - new Date(a.time))
    .slice(0, 3)

  const handleMarkAllRead = () => {
    markNotificationsAsRead()
  }

  return (
    <div className="dropdown-menu" ref={dropdownRef} style={{ width: '320px' }}>
      <div className="dropdown-item" style={{ justifyContent: 'space-between' }}>
        <strong>Notifications</strong>
        {notifications.some(n => !n.read) && (
          <button 
            onClick={handleMarkAllRead}
            className="btn btn-secondary"
            style={{ padding: '4px 8px', fontSize: '12px' }}
          >
            <Check size={12} />
            Mark all read
          </button>
        )}
      </div>

      {recentNotifications.length === 0 ? (
        <div className="dropdown-item" style={{ justifyContent: 'center', color: 'var(--muted)' }}>
          <Bell size={16} />
          <span>No notifications</span>
        </div>
      ) : (
        recentNotifications.map((notification) => (
          <div
            key={notification.id}
            className="dropdown-item"
            style={{ 
              alignItems: 'flex-start',
              borderBottom: '1px solid var(--bg)',
              opacity: notification.read ? 0.6 : 1
            }}
          >
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 500, marginBottom: '4px' }}>
                {notification.title}
              </div>
              <div style={{ fontSize: '14px', color: 'var(--muted)', marginBottom: '4px' }}>
                {notification.body}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--muted)' }}>
                {formatRelativeTime(notification.time)}
              </div>
            </div>
            {!notification.read && (
              <div style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: 'var(--primary)',
                marginLeft: '8px'
              }} />
            )}
          </div>
        ))
      )}
    </div>
  )
}

export default NotificationDropdown