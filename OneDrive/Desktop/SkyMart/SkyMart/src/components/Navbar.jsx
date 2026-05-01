import React, { useContext } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AppContext'
import { CartContext } from '../context/CartContext'

const navItems = [
  { to: '/dashboard', label: 'Home', end: true },
  { to: '/dashboard/about', label: 'About' },
  { to: '/dashboard/contact', label: 'Contact' },
  { to: '/dashboard/Cart', label: 'Cart' },
]

const NavBar = () => {
  const navigate = useNavigate()
  const { loggedInUsers, setLoggedInUsers } = useContext(AuthContext)
  const { cartItems } = useContext(CartContext)

  const handleLogout = () => {
    localStorage.removeItem('logged user')
    setLoggedInUsers(null)
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-30 border-b border-white/60 bg-white/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-sm font-bold text-white">
            SM
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">SkyMart</p>
            <h1 className="text-sm font-semibold text-slate-900">Dashboard</h1>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `rounded-xl px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-[0_10px_25px_-12px_rgba(15,23,42,0.9)]'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
            >
              {item.label}
              {item.label === 'Cart' && (
                <span className="ml-2 rounded-full bg-white/20 px-1.5 py-0.5 text-xs">{cartItems.length}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 sm:block">
            {loggedInUsers?.email || loggedInUsers?.name || 'User'}
          </div>
          <button
            onClick={handleLogout}
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  )
}

export default NavBar
