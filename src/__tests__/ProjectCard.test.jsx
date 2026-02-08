import React from 'react'
import { render, screen } from '@testing-library/react'
import ProjectCard from '../components/ProjectCard'

test('renders project card with title, description and image', () => {
  const project = {
    title: 'Sample',
    description: 'Sample desc',
    image: '/src/assets/header.png'
  }

  render(<ProjectCard project={project} />)

  expect(screen.getByRole('img')).toHaveAttribute('src', project.image)
  expect(screen.getByText('Sample')).toBeInTheDocument()
  expect(screen.getByText('Sample desc')).toBeInTheDocument()
})
