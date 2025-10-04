import React, { useState, useContext } from 'react'
import { Plus } from 'lucide-react'
import { AppContext } from '../components/DashboardWrapper'
import ProjectTable from '../components/ProjectTable'
import AddProjectForm from '../components/AddProjectForm'

function Projects() {
  const [showAddForm, setShowAddForm] = useState(false)
  const [toast, setToast] = useState(null)

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
        <h1 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '32px' }}>Projects</h1>
        <button 
          className="btn btn-primary"
          onClick={() => setShowAddForm(true)}
        >
          <Plus size={20} />
          Add Project
        </button>
      </div>

      <ProjectTable />

      {showAddForm && (
        <AddProjectForm 
          onClose={() => setShowAddForm(false)}
          showToast={showToast}
        />
      )}

      {toast && (
        <div className={`toast ${toast.type === 'error' ? 'error' : ''}`}>
          {toast.message}
        </div>
      )}
    </div>
  )
}

export default Projects