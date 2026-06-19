import { StatsCard } from '../../components/dashboard/StatsCard'
import AnalyticsCard from '../../components/dashboard/AnalyticsCard'
import { useProvider } from '../../hooks/useProvider'
import Loader from '../../components/common/Loader'

export default function Analytics() {
  const { provider, loading } = useProvider()

  if (loading) return <Loader />

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold text-gray-900">Analytics</h1>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatsCard label="Total reviews" value={provider?.reviewCount ?? 0} icon="⭐" />
        <StatsCard label="Avg. rating" value={provider?.rating?.toFixed(1) ?? '—'} icon="📊" />
        <StatsCard label="Profile views" value="—" icon="👁️" trend="Coming soon" />
        <StatsCard label="Favorites" value="—" icon="❤️" trend="Coming soon" />
      </div>

      <AnalyticsCard title="Rating over time">
        <div className="h-32 flex items-center justify-center text-sm text-gray-400 bg-gray-50 rounded-xl">
          Charts coming in Phase 5
        </div>
      </AnalyticsCard>

      <AnalyticsCard title="Reviews per month">
        <div className="h-32 flex items-center justify-center text-sm text-gray-400 bg-gray-50 rounded-xl">
          Charts coming in Phase 5
        </div>
      </AnalyticsCard>
    </div>
  )
}
