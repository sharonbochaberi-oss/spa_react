import React from 'react'

/**
 * ProjectCard Component - Reusable card component for displaying individual projects.
 * 
 * PROPS:
 * - project (object): Contains title, description, image properties
 *   Example: { id: 1, title: 'Project', description: 'Desc', image: 'path/to/img.png' }
 * 
 * FEATURES:
 * - Displays project image with fallback placeholder
 * - Shows project title and description
 * - Semantic HTML with <article> tag
 * 
 * REUSABILITY:
 * - Accepts any project object structure
 * - Can be easily extended with buttons, links, or additional metadata
 * - Responsive image handling
 */
export default function ProjectCard({ project }) {
  const { title, description, image } = project

  return (
    <article className="card project-card">
      {/* Image with fallback placeholder for missing images */}
      {image ? (
        <img src={image} alt={title} className="project-image" />
      ) : (
        <div className="project-image placeholder" />
      )}

      {/* Project metadata */}
      <div className="project-body">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  )
}
