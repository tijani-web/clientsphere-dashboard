import React, { useState, useContext } from 'react'
import { ChevronUp, ChevronDown, Eye, Edit, CheckCircle } from 'lucide-react'
import { AppContext } from './DashboardWrapper'
import ProjectRow from './ProjectRow'
import SearchBar from './SearchBar'
import Pagination from './Pagination'
import '../styles/table.css'

function ProjectTable() {
  const { projects, updateProject } = useContext(AppContext)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')
  const [sortField, setSortField] = useState('name')
  const [sortDirection, setSortDirection] = useState('asc')
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(6)

  // Filter projects
  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.client.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'All' || project.status === statusFilter
    const matchesPriority = priorityFilter === 'All' || project.priority === priorityFilter
    
    return matchesSearch && matchesStatus && matchesPriority
  })

  // Sort projects
  const sortedProjects = [...filteredProjects].sort((a, b) => {
    let aValue = a[sortField]
    let bValue = b[sortField]

    if (sortField === 'deadline') {
      aValue = new Date(aValue)
      bValue = new Date(bValue)
    }

    if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1
    if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1
    return 0
  })

  // Paginate projects
  const totalPages = Math.ceil(sortedProjects.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedProjects = sortedProjects.slice(startIndex, startIndex + itemsPerPage)

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
    setCurrentPage(1)
  }

  const handleMarkComplete = (projectId) => {
    updateProject(projectId, { status: 'Completed', progress: 100 })
  }

  const getSortClass = (field) => {
    if (sortField !== field) return 'sortable'
    return `sortable ${sortDirection}`
  }

  return (
    <div className="table-container">
      <div className="table-header">
        <h2 className="card-title">Projects ({filteredProjects.length})</h2>
        
        <div className="table-actions">
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
          
          <select 
            className="filter-select"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value)
              setCurrentPage(1)
            }}
          >
            <option value="All">All Status</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="On Hold">On Hold</option>
          </select>

          <select 
            className="filter-select"
            value={priorityFilter}
            onChange={(e) => {
              setPriorityFilter(e.target.value)
              setCurrentPage(1)
            }}
          >
            <option value="All">All Priority</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
      </div>

      {paginatedProjects.length === 0 ? (
        <div className="empty-state">
          <FolderOpen />
          <p>No projects found matching your criteria</p>
        </div>
      ) : (
        <>
          <table className="table">
            <thead>
              <tr>
                <th 
                  className={getSortClass('name')}
                  onClick={() => handleSort('name')}
                  aria-sort={sortField === 'name' ? (sortDirection === 'asc' ? 'ascending' : 'descending') : 'none'}
                >
                  Project Name
                </th>
                <th 
                  className={getSortClass('client')}
                  onClick={() => handleSort('client')}
                  aria-sort={sortField === 'client' ? (sortDirection === 'asc' ? 'ascending' : 'descending') : 'none'}
                >
                  Client
                </th>
                <th>Status</th>
                <th 
                  className={getSortClass('deadline')}
                  onClick={() => handleSort('deadline')}
                  aria-sort={sortField === 'deadline' ? (sortDirection === 'asc' ? 'ascending' : 'descending') : 'none'}
                >
                  Deadline
                </th>
                <th 
                  className={getSortClass('budget')}
                  onClick={() => handleSort('budget')}
                  aria-sort={sortField === 'budget' ? (sortDirection === 'asc' ? 'ascending' : 'descending') : 'none'}
                >
                  Budget
                </th>
                <th>Progress</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedProjects.map(project => (
                <ProjectRow 
                  key={project.id} 
                  project={project}
                  onMarkComplete={handleMarkComplete}
                />
              ))}
            </tbody>
          </table>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            itemsPerPage={itemsPerPage}
            onItemsPerPageChange={setItemsPerPage}
            totalItems={filteredProjects.length}
          />
        </>
      )}
    </div>
  )
}

export default ProjectTable