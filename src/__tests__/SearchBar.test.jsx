import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SearchBar from '../components/SearchBar'

test('renders search input and calls setter on input', async () => {
  const user = userEvent.setup()
  const setSearchQuery = jest.fn()
  render(<SearchBar searchQuery="" setSearchQuery={setSearchQuery} />)

  const input = screen.getByPlaceholderText(/search projects/i)
  expect(input).toBeInTheDocument()

  await user.type(input, 'Wave')
  expect(setSearchQuery).toHaveBeenCalled()
})
