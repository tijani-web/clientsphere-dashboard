import React, { useState, useContext } from 'react'
import { Moon, Sun, Bell, User, Settings, LogOut } from 'lucide-react'
import { AppContext } from './DashboardWrapper'
import NotificationDropdown from './NotificationDropdown'
import '../styles/header.css'
import logo from '/sphere logo.png'


function Header() {
  const { theme, toggleTheme, currentUser, notifications } = useContext(AppContext)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <div className="logo">
            <img src={logo} alt="client sphere logo" />
          </div>
        </div>

        <div className="header-right">
          <button 
            className="icon-button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          <div className="dropdown">
            <button 
              className="icon-button"
              onClick={() => setShowNotifications(!showNotifications)}
              aria-label="View notifications"
            >
              <Bell size={20} />
              {unreadCount > 0 && (
                <span className="notification-badge">{unreadCount}</span>
              )}
            </button>

            {showNotifications && (
              <NotificationDropdown onClose={() => setShowNotifications(false)} />
            )}
          </div>

          <div className="dropdown">
            <div 
              className="avatar"
              onClick={() => setShowUserMenu(!showUserMenu)}
            >
              {currentUser.avatar}
            </div>

            {showUserMenu && (
              <div className="dropdown-menu">
                <div className="dropdown-item">
                  <User size={16} />
                  <span>Profile</span>
                </div>
                <div className="dropdown-item">
                  <Settings size={16} />
                  <span>Settings</span>
                </div>
                <div className="dropdown-item">
                  <LogOut size={16} />
                  <span>Logout</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header