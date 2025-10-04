import React from 'react'

function Footer() {
  return (
    <footer style={{ 
      textAlign: 'center', 
      padding: '20px', 
      color: 'var(--muted)',
      borderTop: '1px solid var(--bg)',
      marginTop: '40px'
    }}>
      <p>ClientSphere Dashboard &copy; 2024. Built as part of Elevvo Pathways internship.</p>
    </footer>
  )
}

export default Footer