import React from 'react'
import { render, screen } from '@testing-library/react'
import ProjectList from '../components/ProjectList'

test('renders empty message when no projects', () => {
  render(<ProjectList projects={[]} />)
  expect(screen.getByText(/no projects yet/i)).toBeInTheDocument()
})

test('renders list of projects', () => {
  const projects = [
    { id: 1, title: 'A', description: 'a' },
    { id: 2, title: 'B', description: 'b' }
  ]
  render(<ProjectList projects={projects} />)
  expect(screen.getByText('A')).toBeInTheDocument()
  expect(screen.getByText('B')).toBeInTheDocument()
})
