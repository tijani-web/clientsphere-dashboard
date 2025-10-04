import React from 'react'
import { Search } from 'lucide-react'

function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <Search size={16} />
      <input
        type="text"
        placeholder="Search projects..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search projects"
      />
    </div>
  )
}

export default SearchBar