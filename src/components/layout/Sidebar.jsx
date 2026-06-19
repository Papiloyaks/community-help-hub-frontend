import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { ROLES } from '../../constants/roles'
import {
  RiDashboardLine, RiUserLine, RiHeartLine, RiSettings3Line,
  RiStoreLine, RiImageLine, RiStarLine, RiBarChartLine,
  RiGroupLine, RiListCheck, RiAlertLine,
} from 'react-icons/ri'

const navItems = {
  [ROLES.USER]: [
    { to: '/dashboard', icon: RiDashboardLine, label: 'Dashboard' },
    { to: '/profile', icon: RiUserLine, label: 'Profile' },
    { to: '/favorites', icon: RiHeartLine, label: 'Favorites' },
    { to: '/settings', icon: RiSettings3Line, label: 'Settings' },
  ],
  [ROLES.PROVIDER]: [
    { to: '/provider/dashboard', icon: RiDashboardLine, label: 'Dashboard' },
    { to: '/provider/profile', icon: RiStoreLine, label: 'Edit Profile' },
    { to: '/provider/portfolio', icon: RiImageLine, label: 'Portfolio' },
    { to: '/provider/reviews', icon: RiStarLine, label: 'Reviews' },
    { to: '/provider/analytics', icon: RiBarChartLine, label: 'Analytics' },
  ],
  [ROLES.ADMIN]: [
    { to: '/admin/dashboard', icon: RiDashboardLine, label: 'Dashboard' },
    { to: '/admin/users', icon: RiGroupLine, label: 'Users' },
    { to: '/admin/providers', icon: RiStoreLine, label: 'Providers' },
    { to: '/admin/categories', icon: RiListCheck, label: 'Categories' },
    { to: '/admin/reports', icon: RiAlertLine, label: 'Reports' },
  ],
}

export default function Sidebar() {
  const { user } = useAuth()
  const items = navItems[user?.role] || []

  return (
    <aside className="w-56 shrink-0 hidden md:block">
      <nav className="flex flex-col gap-1">
        {items.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary-50 text-primary-700'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
