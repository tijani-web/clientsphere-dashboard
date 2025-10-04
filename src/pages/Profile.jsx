import React, { useState } from 'react'
import ProfileForm from '../components/ProfileForm'

function Profile() {
  const [toast, setToast] = useState(null)

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  return (
    <div className="container">
      <h1 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '32px', marginBottom: '24px' }}>
        Profile
      </h1>

      <ProfileForm showToast={showToast} />

      {toast && (
        <div className={`toast ${toast.type === 'error' ? 'error' : ''}`}>
          {toast.message}
        </div>
      )}
    </div>
  )
}

export default Profile