import { useAuth } from '../../context/AuthContext'
import { StatsCard } from '../../components/dashboard/StatsCard'
import RecentReviews from '../../components/dashboard/RecentReviews'
import { Link } from 'react-router-dom'

export default function UserDashboard() {
  const { user } = useAuth()

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-gray-900">
          Hello, {user?.name?.split(' ')[0]} 👋
        </h1>
        <p className="text-gray-500 text-sm mt-1">Here's what's happening with your account.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <StatsCard label="Reviews given" value="0" icon="⭐" />
        <StatsCard label="Favorites saved" value="0" icon="❤️" />
        <StatsCard label="Providers contacted" value="0" icon="💬" />
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-gray-900">Your recent reviews</h2>
          <Link to="/providers" className="text-sm text-primary-600 hover:underline">Browse providers</Link>
        </div>
        <RecentReviews reviews={[]} />
      </div>
    </div>
  )
}
