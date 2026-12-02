import { Link, NavLink, useNavigate } from 'react-router'
import useCart from '../hooks/useCart'
import { useAuth } from '../hooks/useAuth'

function navClass({ isActive }) {
  return isActive ? 'active' : undefined
}

export default function Header() {
  const { count } = useCart()
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/')
  }

  return (
    <header className="header">
      <h1 className="logo">
        <Link className="logo-link" to="/">
          CampusEats
        </Link>
      </h1>

      <nav className="nav">
        <NavLink className={navClass} end to="/">
          Vendors
        </NavLink>

        <NavLink className={navClass} to="/cart">
          Cart <span className="badge">{count}</span>
        </NavLink>

        <NavLink className={navClass} to="/orders">
          Orders
        </NavLink>

        {user ? (
          <>
            <span className="user-name">
              Hi, {user.displayName || user.email}
            </span>

            <button type="button" className="link" onClick={handleLogout}>
              Log out
            </button>
          </>
        ) : (
          <NavLink className={navClass} to="/login">
            Log in
          </NavLink>
        )}
      </nav>
    </header>
  )
}