import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import AddProjectForm from '../components/AddProjectForm'

test('submits form and calls addProject with provided data', async () => {
  const user = userEvent.setup()
  const addProject = jest.fn()
  render(<AddProjectForm addProject={addProject} />)

  const titleInput = screen.getByPlaceholderText(/project title/i)
  const descInput = screen.getByPlaceholderText(/short description/i)
  const imageInput = screen.getByPlaceholderText(/image path/i)
  const button = screen.getByRole('button', { name: /add project/i })

  await user.type(titleInput, 'New Project')
  await user.type(descInput, 'A short description')
  await user.type(imageInput, '/src/assets/header.png')
  await user.click(button)

  expect(addProject).toHaveBeenCalledTimes(1)
  expect(addProject.mock.calls[0][0]).toMatchObject({ title: 'New Project' })
})
