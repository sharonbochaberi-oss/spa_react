import React from 'react'
import ProjectCard from './ProjectCard'

/**
 * ProjectList Component - Container for displaying portfolio projects.
 * 
 * PROPS:
 * - projects (array): Array of project objects to display
 * 
 * FEATURES:
 * - Responsive grid layout (3 columns desktop, 2 tablet, 1 mobile)
 * - Empty state message when no projects available
 * - Maps over projects array to render individual ProjectCard components
 * 
 * COMPONENT REUSABILITY:
 * - Accepts any array of project objects
 * - ProjectCard handles individual item rendering
 */
export default function ProjectList({ projects }) {
  // Empty state: Show helpful message when no projects match search
  if (!projects.length) {
    return <p className="empty">No projects yet — add one to get started.</p>
  }

  // Render grid of project cards
  return (
    <section className="projects-grid">
      {projects.map((p) => (
        <ProjectCard key={p.id} project={p} />
      ))}
    </section>
  )
}
