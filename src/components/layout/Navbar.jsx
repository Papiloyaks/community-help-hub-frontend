import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { ROLES } from '../../constants/roles'
import { RiMenuLine, RiCloseLine, RiUserLine, RiLogoutBoxLine } from 'react-icons/ri'

const dashboardPath = {
  [ROLES.USER]: '/dashboard',
  [ROLES.PROVIDER]: '/provider/dashboard',
  [ROLES.ADMIN]: '/admin/dashboard',
}

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center text-white font-bold text-sm">N</span>
          <span className="font-display font-semibold text-gray-900 text-lg hidden sm:block">NaboHub</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/providers" className={({ isActive }) =>
            `text-sm font-medium transition-colors ${isActive ? 'text-primary-600' : 'text-gray-600 hover:text-gray-900'}`
          }>
            Browse
          </NavLink>
          <NavLink to="/about" className={({ isActive }) =>
            `text-sm font-medium transition-colors ${isActive ? 'text-primary-600' : 'text-gray-600 hover:text-gray-900'}`
          }>
            About
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) =>
            `text-sm font-medium transition-colors ${isActive ? 'text-primary-600' : 'text-gray-600 hover:text-gray-900'}`
          }>
            Contact
          </NavLink>
        </nav>

        {/* Auth controls */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              <Link
                to={dashboardPath[user.role] || '/'}
                className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors"
              >
                <RiUserLine size={16} />
                {user.name?.split(' ')[0]}
              </Link>
              <button
                onClick={handleLogout}
                className="btn-secondary text-sm flex items-center gap-1.5"
              >
                <RiLogoutBoxLine size={15} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-secondary text-sm hover:bg-green-700 hover:text-white">Login</Link>
              <Link to="/register" className="btn-primary text-sm hover:bg-white hover:text-black border font-s">Get Started</Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <RiCloseLine size={22} /> : <RiMenuLine size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 flex flex-col gap-3">
          <NavLink to="/providers" className="text-sm font-medium text-gray-700" onClick={() => setMenuOpen(false)}>Browse Providers</NavLink>
          <NavLink to="/about" className="text-sm font-medium text-gray-700" onClick={() => setMenuOpen(false)}>About</NavLink>
          <NavLink to="/contact" className="text-sm font-medium text-gray-700" onClick={() => setMenuOpen(false)}>Contact</NavLink>
          <hr className="border-gray-100" />
          {user ? (
            <>
              <Link to={dashboardPath[user.role]} className="text-sm font-medium text-primary-600" onClick={() => setMenuOpen(false)}>My Dashboard</Link>
              <button onClick={handleLogout} className="text-left text-sm font-medium text-gray-700">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-secondary text-sm text-center" onClick={() => setMenuOpen(false)}>Login</Link>
              <Link to="/register" className="btn-primary text-sm text-center" onClick={() => setMenuOpen(false)}>Get Started</Link>
            </>
          )}
        </div>
      )}
    </header>
  )
}
