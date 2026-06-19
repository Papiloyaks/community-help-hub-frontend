import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { ROLES } from '../constants/roles'

export default function UserRoute() {
  const { user } = useAuth()

  if (user?.role !== ROLES.USER) return <Navigate to="/" replace />

  return <Outlet />
}
