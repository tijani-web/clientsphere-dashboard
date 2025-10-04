import React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

function Pagination({ 
  currentPage, 
  totalPages, 
  onPageChange, 
  itemsPerPage, 
  onItemsPerPageChange,
  totalItems 
}) {
  const pageNumbers = []
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i)
  }

  const startItem = (currentPage - 1) * itemsPerPage + 1
  const endItem = Math.min(currentPage * itemsPerPage, totalItems)

  return (
    <div style={{ 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'space-between', 
      padding: '16px 20px',
      borderTop: '1px solid var(--bg)'
    }}>
      <div style={{ fontSize: '14px', color: 'var(--muted)' }}>
        Showing {startItem}-{endItem} of {totalItems} projects
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <select 
          value={itemsPerPage}
          onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
          style={{ 
            padding: '6px 8px',
            borderRadius: '4px',
            background: 'var(--bg)',
            color: 'var(--text)',
            border: '1px solid var(--muted)'
          }}
        >
          <option value={6}>6 per page</option>
          <option value={10}>10 per page</option>
          <option value={12}>12 per page</option>
        </select>

        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <button
            className="btn btn-secondary"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label="Previous page"
          >
            <ChevronLeft size={16} />
          </button>

          {pageNumbers.map(number => (
            <button
              key={number}
              className={`btn ${currentPage === number ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => onPageChange(number)}
              aria-label={`Page ${number}`}
              aria-current={currentPage === number ? 'page' : undefined}
            >
              {number}
            </button>
          ))}

          <button
            className="btn btn-secondary"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            aria-label="Next page"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Pagination