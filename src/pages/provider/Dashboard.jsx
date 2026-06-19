import { useAuth } from '../../context/AuthContext'
import { useProvider } from '../../hooks/useProvider'
import { StatsCard } from '../../components/dashboard/StatsCard'
import RecentReviews from '../../components/dashboard/RecentReviews'
import { useReviews } from '../../hooks/useReviews'
import Loader from '../../components/common/Loader'
import { Link } from 'react-router-dom'

export default function ProviderDashboard() {
  const { user } = useAuth()
  const { provider, loading } = useProvider()
  const { reviews } = useReviews()

  if (loading) return <Loader />

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-gray-900">
          Welcome, {user?.name?.split(' ')[0]} 
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          {provider?.verified
            ? '✅ Your profile is verified'
            : '⏳ Verification pending — we\'ll review your profile soon.'}
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatsCard label="Total reviews" value={provider?.reviewCount ?? 0} icon="⭐" />
        <StatsCard label="Avg. rating" value={provider?.rating?.toFixed(1) ?? '—'} icon="📊" />
        <StatsCard label="Profile views" value="—" icon="👁️" trend="Coming soon" />
        <StatsCard label="Status" value={provider?.verified ? 'Verified' : 'Pending'} icon="🏷️" />
      </div>

      {!provider && (
        <div className="card p-6 bg-primary-50 border-primary-200">
          <p className="font-medium text-primary-800 mb-1">Complete your profile</p>
          <p className="text-sm text-primary-700 mb-4">Add your business details so customers can find and contact you.</p>
          <Link to="/provider/profile" className="btn-primary text-sm">Set up profile →</Link>
        </div>
      )}

      <div>
        <h2 className="font-semibold text-gray-900 mb-4">Recent reviews</h2>
        <RecentReviews reviews={reviews} />
      </div>
    </div>
  )
}
