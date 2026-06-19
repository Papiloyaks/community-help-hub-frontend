import { StatsCard } from '../../components/dashboard/StatsCard'

export default function AdminDashboard() {
  // TODO: fetch platform-wide stats from API
  return (
    <div className="space-y-8">
      <h1 className="font-display text-2xl font-bold text-gray-900">Admin Dashboard</h1>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatsCard label="Total users" value="—" icon="👤" />
        <StatsCard label="Providers" value="—" icon="🏪" />
        <StatsCard label="Reviews" value="—" icon="⭐" />
        <StatsCard label="Pending verification" value="—" icon="⏳" />
      </div>

      <div className="card p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Quick actions</h2>
        <div className="grid sm:grid-cols-3 gap-3">
          {[
            { label: 'Review pending providers', href: '/admin/providers', icon: '✅' },
            { label: 'Manage categories', href: '/admin/categories', icon: '📂' },
            { label: 'View reports', href: '/admin/reports', icon: '🚩' },
          ].map(({ label, href, icon }) => (
            <a key={href} href={href} className="card p-4 hover:shadow-md transition-shadow flex items-center gap-3">
              <span className="text-2xl">{icon}</span>
              <span className="text-sm font-medium text-gray-700">{label}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
