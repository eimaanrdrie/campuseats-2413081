import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import ProtectedRoute from '../components/ProtectedRoute'
import { useAuth } from '../hooks/useAuth'

vi.mock('../hooks/useAuth', () => ({ useAuth: vi.fn() }))

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/login" element={<p>Login page</p>} />

        <Route element={<ProtectedRoute />}>
          <Route path="/orders" element={<p>Orders page</p>} />
        </Route>
      </Routes>
    </MemoryRouter>
  )
}

describe('ProtectedRoute', () => {
  it('sends a guest to the login page', () => {
    useAuth.mockReturnValue({ user: null, loading: false })
    renderAt('/orders')

    expect(screen.getByText('Login page')).toBeInTheDocument()
  })

  it('shows the page to a signed-in user', () => {
    useAuth.mockReturnValue({ user: { uid: 'u1' }, loading: false })
    renderAt('/orders')

    expect(screen.getByText('Orders page')).toBeInTheDocument()
  })
})