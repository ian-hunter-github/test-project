import { beforeEach, describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderApp } from '../test/render'

describe('Login flow', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('shows error for invalid credentials', async () => {
    const user = userEvent.setup()
    renderApp('/login')

    await user.type(screen.getByLabelText(/password/i), 'wrong')
    await user.click(screen.getByRole('button', { name: /^sign in$/i }))

    expect(await screen.findByText(/invalid credentials/i)).toBeInTheDocument()
    expect(screen.getByLabelText('auth-state')).toHaveTextContent(/signed out/i)
  })

  it('navigates to dashboard on valid login', async () => {
    const user = userEvent.setup()
    renderApp('/login')

    await user.type(screen.getByLabelText(/password/i), 'letmein')
    await user.click(screen.getByRole('button', { name: /^sign in$/i }))

    expect(await screen.findByRole('heading', { name: /dashboard/i })).toBeInTheDocument()
    expect(screen.getByLabelText('auth-state')).toHaveTextContent(/signed in as demo/i)
  })

  it('redirects to login if accessing dashboard while signed out', async () => {
    renderApp('/dashboard')
    expect(await screen.findByRole('heading', { name: /sign in/i })).toBeInTheDocument()
  })
})
