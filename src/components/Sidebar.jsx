import React, { useContext } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logo from '/sphere logo.png'
import { 
  LayoutDashboard, 
  FolderOpen, 
  User, 
  Settings,
  X 
} from 'lucide-react'
import { AppContext } from './DashboardWrapper'
import '../styles/sidebar.css'

function Sidebar() {
  const { sidebarOpen, setSidebarOpen } = useContext(AppContext)
  const location = useLocation()

  const navItems = [
    { path: '/overview', icon: LayoutDashboard, label: 'Overview' },
    { path: '/projects', icon: FolderOpen, label: 'Projects' },
    { path: '/profile', icon: User, label: 'Profile' },
    { path: '/settings', icon: Settings, label: 'Settings' }
  ]

  return (
    <>
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h1 style={{
            fontSize: 'clamp(14px, 2.5vw, 1.1rem)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            padding: '20px 0px',
            }} >Freelance Dashboard</h1>
          <button 
            className="icon-button mobile-only"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-item ${isActive ? 'active' : ''}`}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </aside>

      <button 
        className="mobile-toggle"
        onClick={() => setSidebarOpen(true)}
        aria-label="Open sidebar"
      >
        <LayoutDashboard size={24} />
      </button>
    </>
  )
}

export default Sidebar