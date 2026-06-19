import Loader from '../../components/common/Loader'

export default function Reports() {
  // TODO: fetch reports from API
  const reports = []
  const loading = false

  if (loading) return <Loader />

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold text-gray-900">Reports</h1>

      {reports.length === 0 ? (
        <div className="card p-12 text-center text-gray-400">
          <p className="text-3xl mb-3">🚩</p>
          <p className="font-medium text-gray-600">No reports yet</p>
          <p className="text-sm mt-1">User-submitted reports will appear here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {reports.map(r => (
            <div key={r._id} className="card p-4">
              <p className="text-sm font-medium text-gray-900">{r.reason}</p>
              <p className="text-xs text-gray-400 mt-1">Reported by {r.reportedBy?.name}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
