import React from 'react'
import Settings from '../components/Settings'

function SettingsPage() {
  return (
    <div className="container">
      <h1 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '32px', marginBottom: '24px' }}>
        Settings
      </h1>
      
      <Settings />
    </div>
  )
}

export default SettingsPage