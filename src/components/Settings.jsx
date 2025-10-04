import React, { useState } from 'react'

function Settings() {
  const [settings, setSettings] = useState({
    itemsPerPage: 6,
    defaultSort: 'name',
    emailNotifications: true,
    pushNotifications: false
  })

  const handleChange = (field, value) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <div className="card">
      <h2 className="card-title" style={{ marginBottom: '24px' }}>Settings</h2>

      <div className="form-group">
        <label className="form-label">Items Per Page</label>
        <select
          className="form-select"
          value={settings.itemsPerPage}
          onChange={(e) => handleChange('itemsPerPage', Number(e.target.value))}
        >
          <option value={6}>6 items</option>
          <option value={10}>10 items</option>
          <option value={12}>12 items</option>
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">Default Sort</label>
        <select
          className="form-select"
          value={settings.defaultSort}
          onChange={(e) => handleChange('defaultSort', e.target.value)}
        >
          <option value="name">Project Name</option>
          <option value="deadline">Deadline</option>
          <option value="budget">Budget</option>
          <option value="status">Status</option>
        </select>
      </div>

      <div style={{ margin: '24px 0', borderTop: '1px solid var(--bg)' }} />

      <h3 style={{ marginBottom: '16px', fontFamily: 'Poppins, sans-serif' }}>Notifications</h3>

      <div className="form-group">
        <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={settings.emailNotifications}
            onChange={(e) => handleChange('emailNotifications', e.target.checked)}
            style={{ width: '16px', height: '16px' }}
          />
          <span>Email Notifications</span>
        </label>
      </div>

      <div className="form-group">
        <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={settings.pushNotifications}
            onChange={(e) => handleChange('pushNotifications', e.target.checked)}
            style={{ width: '16px', height: '16px' }}
          />
          <span>Push Notifications</span>
        </label>
      </div>

      <button className="btn btn-primary" style={{ marginTop: '24px' }}>
        Save Settings
      </button>
    </div>
  )
}

export default Settings