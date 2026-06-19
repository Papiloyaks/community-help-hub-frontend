import { Routes, Route } from 'react-router-dom'

// Public pages
import Home from '../pages/public/Home'
import About from '../pages/public/About'
import Providers from '../pages/public/Providers'
import ProviderProfile from '../pages/public/ProviderProfile'
import Contact from '../pages/public/Contact'
import NotFound from '../pages/public/NotFound'

// Auth pages
import Login from '../pages/auth/Login'
import Register from '../pages/auth/Register'
import ForgotPassword from '../pages/auth/ForgotPassword'

// User pages
import UserDashboard from '../pages/user/Dashboard'
import UserProfile from '../pages/user/Profile'
import Favorites from '../pages/user/Favorites'
import UserSettings from '../pages/user/Settings'

// Provider pages
import ProviderDashboard from '../pages/provider/Dashboard'
import EditProfile from '../pages/provider/EditProfile'
import Portfolio from '../pages/provider/Portfolio'
import ProviderReviews from '../pages/provider/Reviews'
import Analytics from '../pages/provider/Analytics'

// Admin pages
import AdminDashboard from '../pages/admin/Dashboard'
import AdminUsers from '../pages/admin/Users'
import AdminProviders from '../pages/admin/Providers'
import Categories from '../pages/admin/Categories'
import Reports from '../pages/admin/Reports'

// Route guards
import ProtectedRoute from './ProtectedRoute'
import UserRoute from './UserRoute'
import ProviderRoute from './ProviderRoute'
import AdminRoute from './AdminRoute'

// Layouts
import DashboardLayout from '../components/layout/DashboardLayout'

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/providers" element={<Providers />} />
      <Route path="/providers/:id" element={<ProviderProfile />} />
      <Route path="/contact" element={<Contact />} />

      {/* Auth */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* User (protected) */}
      <Route element={<ProtectedRoute><UserRoute /></ProtectedRoute>}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<UserDashboard />} />
          <Route path="/profile" element={<UserProfile />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/settings" element={<UserSettings />} />
        </Route>
      </Route>

      {/* Provider (protected) */}
      <Route element={<ProtectedRoute><ProviderRoute /></ProtectedRoute>}>
        <Route element={<DashboardLayout />}>
          <Route path="/provider/dashboard" element={<ProviderDashboard />} />
          <Route path="/provider/profile" element={<EditProfile />} />
          <Route path="/provider/portfolio" element={<Portfolio />} />
          <Route path="/provider/reviews" element={<ProviderReviews />} />
          <Route path="/provider/analytics" element={<Analytics />} />
        </Route>
      </Route>

      {/* Admin (protected) */}
      <Route element={<ProtectedRoute><AdminRoute /></ProtectedRoute>}>
        <Route element={<DashboardLayout />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/providers" element={<AdminProviders />} />
          <Route path="/admin/categories" element={<Categories />} />
          <Route path="/admin/reports" element={<Reports />} />
        </Route>
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
