import React from 'react'
import { Eye, Edit, CheckCircle } from 'lucide-react'
import { formatCurrency, formatDate } from '../utils/format'

function ProjectRow({ project, onMarkComplete }) {
  const getStatusClass = (status) => {
    switch (status) {
      case 'Completed': return 'badge-success'
      case 'In Progress': return 'badge-warning'
      case 'On Hold': return 'badge-danger'
      default: return 'badge-info'
    }
  }

  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'High': return 'badge-danger'
      case 'Medium': return 'badge-warning'
      case 'Low': return 'badge-success'
      default: return 'badge-info'
    }
  }

  return (
    <tr>
      <td>
        <div>
          <div style={{ fontWeight: 500, marginBottom: '4px' }}>{project.name}</div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }} className="line-clamp-2">
            {project.description}
          </div>
        </div>
      </td>
      <td>{project.client}</td>
      <td>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <span className={`badge ${getStatusClass(project.status)}`}>
            {project.status}
          </span>
          <span className={`badge ${getPriorityClass(project.priority)}`}>
            {project.priority}
          </span>
        </div>
      </td>
      <td>{formatDate(project.deadline)}</td>
      <td>{formatCurrency(project.budget)}</td>
      <td>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${project.progress}%` }}
            />
          </div>
          <span style={{ fontSize: '14px', minWidth: '40px' }}>
            {project.progress}%
          </span>
        </div>
      </td>
      <td>
        <div className="action-buttons">
          <button className="action-btn" aria-label="View project">
            <Eye size={16} />
          </button>
          <button className="action-btn" aria-label="Edit project">
            <Edit size={16} />
          </button>
          {project.status !== 'Completed' && (
            <button 
              className="action-btn" 
              onClick={() => onMarkComplete(project.id)}
              aria-label="Mark as complete"
            >
              <CheckCircle size={16} />
            </button>
          )}
        </div>
      </td>
    </tr>
  )
}

export default ProjectRow