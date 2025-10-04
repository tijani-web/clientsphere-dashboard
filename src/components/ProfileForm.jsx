import React, { useState, useContext } from 'react'
import { AppContext } from './DashboardWrapper'
import '../styles/forms.css'
function ProfileForm({ showToast }) {
  const { currentUser, theme, toggleTheme } = useContext(AppContext)
  const [formData, setFormData] = useState({
    name: currentUser.name,
    email: currentUser.email,
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (formData.newPassword && formData.newPassword !== formData.confirmPassword) {
      showToast('New passwords do not match', 'error')
      return
    }

    // In a real app, you would send this to a backend
    showToast('✅ Profile updated successfully!')
  }

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <div className="card">
      <h2 className="card-title" style={{ marginBottom: '24px' }}>Profile Settings</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-input"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-input"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              required
            />
          </div>
        </div>

        <div style={{ margin: '32px 0', borderTop: '1px solid var(--bg)' }} />

        <h3 style={{ marginBottom: '16px', fontFamily: 'Poppins, sans-serif' }}>Password Change</h3>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Current Password</label>
            <input
              type="password"
              className="form-input"
              value={formData.currentPassword}
              onChange={(e) => handleChange('currentPassword', e.target.value)}
              placeholder="Enter current password"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">New Password</label>
            <input
              type="password"
              className="form-input"
              value={formData.newPassword}
              onChange={(e) => handleChange('newPassword', e.target.value)}
              placeholder="Enter new password"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Confirm New Password</label>
            <input
              type="password"
              className="form-input"
              value={formData.confirmPassword}
              onChange={(e) => handleChange('confirmPassword', e.target.value)}
              placeholder="Confirm new password"
            />
          </div>
        </div>

        <div style={{ margin: '32px 0', borderTop: '1px solid var(--bg)' }} />

        <h3 style={{ marginBottom: '16px', fontFamily: 'Poppins, sans-serif' }}>Preferences</h3>

        <div className="form-group">
          <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={theme === 'dark'}
              onChange={toggleTheme}
              style={{ width: '16px', height: '16px' }}
            />
            <span>Enable Dark Mode</span>
          </label>
        </div>

        <button type="submit" className="btn btn-primary" style={{ marginTop: '24px' }}>
          Save Changes
        </button>
      </form>
    </div>
  )
}

export default ProfileForm