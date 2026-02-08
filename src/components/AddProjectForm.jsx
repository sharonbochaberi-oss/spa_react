import React, { useState } from 'react'

/**
 * AddProjectForm Component - Controlled form for adding new projects.
 * 
 * PROPS:
 * - addProject (function): Callback to notify parent of form submission
 * 
 * STATE MANAGEMENT:
 * - Maintains separate state for title, description, image fields
 * - Implements controlled component pattern for React form handling
 * 
 * FEATURES:
 * - Form validation (prevents empty/whitespace-only titles)
 * - Auto-clear fields after successful submission
 * - Responsive grid layout (3-col desktop, 2-col tablet, 1-col mobile)
 * 
 * EVENT HANDLING:
 * - onChange: Updates individual field state as user types
 * - onSubmit: Validates, calls parent callback, clears form
 */
export default function AddProjectForm({ addProject }) {
  // Controlled form fields - each managed independently
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [image, setImage] = useState('')

  /**
   * Form submission handler.
   * Validates input, notifies parent, and resets form state.
   */
  const handleSubmit = (e) => {
    e.preventDefault()
    // Validation: Title is required
    if (!title.trim()) return
    // Notify parent component with new project data
    addProject({ title, description, image })
    // Clear fields for next entry
    setTitle('')
    setDescription('')
    setImage('')
  }

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <input
        placeholder="Project title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        placeholder="Short description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        placeholder="Image path (optional)"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />
      <button type="submit">Add Project</button>
    </form>
  )
}
