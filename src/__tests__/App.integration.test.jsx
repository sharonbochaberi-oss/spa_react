import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'

test('integration: add project appears in list', async () => {
  const user = userEvent.setup()
  render(<App />)

  const titleInput = screen.getByPlaceholderText(/project title/i)
  const descInput = screen.getByPlaceholderText(/short description/i)
  const addBtn = screen.getByRole('button', { name: /add project/i })

  await user.type(titleInput, 'Integration Project')
  await user.type(descInput, 'Integration desc')
  await user.click(addBtn)

  expect(await screen.findByText('Integration Project')).toBeInTheDocument()
})
