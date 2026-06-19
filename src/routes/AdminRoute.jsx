import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { ROLES } from '../constants/roles'

export default function AdminRoute() {
  const { user } = useAuth()

  if (user?.role !== ROLES.ADMIN) return <Navigate to="/" replace />

  return <Outlet />
}
