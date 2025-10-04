import React, { useState, useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'
import projectsData from '../data/projects.json'
import activitiesData from '../data/activities.json'
import notificationsData from '../data/notifications.json'
import '../styles/layout.css'

export const AppContext = React.createContext()

function DashboardWrapper() {
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem('projects')
    return saved ? JSON.parse(saved) : projectsData
  })

  const [activities] = useState(activitiesData)
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('notifications')
    return saved ? JSON.parse(saved) : notificationsData
  })

  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light'
  })

  const [currentUser] = useState({
    name: 'Basit Tijani',
    email: 'basiittdev@gmail.com',
    avatar: 'BT'
  })

  useEffect(() => {
    localStorage.setItem('projects', JSON.stringify(projects))
  }, [projects])

  useEffect(() => {
    localStorage.setItem('notifications', JSON.stringify(notifications))
  }, [notifications])

  useEffect(() => {
    localStorage.setItem('theme', theme)
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  const addProject = (newProject) => {
    setProjects(prev => [...prev, newProject])
  }

  const updateProject = (projectId, updates) => {
    setProjects(prev => prev.map(project => 
      project.id === projectId ? { ...project, ...updates } : project
    ))
  }

  const markNotificationsAsRead = () => {
    setNotifications(prev => prev.map(notif => ({ ...notif, read: true })))
  }

  const contextValue = {
    projects,
    activities,
    notifications,
    currentUser,
    theme,
    sidebarOpen,
    setSidebarOpen,
    toggleTheme,
    addProject,
    updateProject,
    markNotificationsAsRead
  }

  return (
    <AppContext.Provider value={contextValue}>
      <div className="dashboard-wrapper">
        <Sidebar />
        <Header />
        <main className="main">
          <Outlet />
        </main>
        {sidebarOpen && (
          <div 
            className="sidebar-overlay"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </div>
    </AppContext.Provider>
  )
}

export default DashboardWrapper