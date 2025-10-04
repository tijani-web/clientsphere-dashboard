import React, { useState, useContext } from 'react'
import { X } from 'lucide-react'
import { AppContext } from './DashboardWrapper'

function AddProjectForm({ onClose, showToast }) {
  const { addProject } = useContext(AppContext)
  const [formData, setFormData] = useState({
    name: '',
    client: '',
    status: 'In Progress',
    priority: 'Medium',
    deadline: '',
    budget: '',
    description: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.name || !formData.client || !formData.deadline || !formData.budget) {
      showToast('Please fill in all required fields', 'error')
      return
    }

    const newProject = {
      id: crypto.randomUUID(),
      name: formData.name,
      client: formData.client,
      status: formData.status,
      priority: formData.priority,
      deadline: formData.deadline,
      budget: parseFloat(formData.budget),
      progress: formData.status === 'Completed' ? 100 : 0,
      description: formData.description
    }

    addProject(newProject)
    showToast('✅ Project added successfully!')
    onClose()
  }

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <div className="modal-overlay">
      <div className="card" style={{ maxWidth: '600px', width: '90vw', maxHeight: '90vh', overflow: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h2 className="card-title">Add New Project</h2>
          <button className="icon-button" onClick={onClose} aria-label="Close form">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Project Name *</label>
              <input
                type="text"
                className="form-input"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="Enter project name"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Client Name *</label>
              <input
                type="text"
                className="form-input"
                value={formData.client}
                onChange={(e) => handleChange('client', e.target.value)}
                placeholder="Enter client name"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Status</label>
              <select
                className="form-select"
                value={formData.status}
                onChange={(e) => handleChange('status', e.target.value)}
              >
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
                <option value="On Hold">On Hold</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Priority</label>
              <select
                className="form-select"
                value={formData.priority}
                onChange={(e) => handleChange('priority', e.target.value)}
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Deadline *</label>
              <input
                type="date"
                className="form-input"
                value={formData.deadline}
                onChange={(e) => handleChange('deadline', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Budget ($) *</label>
              <input
                type="number"
                className="form-input"
                value={formData.budget}
                onChange={(e) => handleChange('budget', e.target.value)}
                placeholder="0.00"
                min="0"
                step="0.01"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className="form-textarea"
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Project description..."
              rows="3"
            />
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '24px' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Add Project
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddProjectForm