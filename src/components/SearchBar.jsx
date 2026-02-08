import React from 'react'

/**
 * SearchBar Component - Controlled input for real-time project filtering.
 * 
 * PROPS:
 * - searchQuery (string): Current search query from parent App state
 * - setSearchQuery (function): State setter for updating search in parent
 * 
 * EVENT HANDLING:
 * - onChange: Captures user input and updates parent state instantly
 *   Enables live filtering without submit button
 * 
 * ACCESSIBILITY:
 * - aria-label: Provides screen reader support
 * - placeholder: Clear visual hint for users
 * 
 * REUSABILITY:
 * - Can be adapted for different search fields by passing custom placeholder
 */
export default function SearchBar({ searchQuery, setSearchQuery }) {
  return (
    <div className="searchbar">
      <input
        aria-label="Search projects"
        placeholder="Search projects..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  )
}
