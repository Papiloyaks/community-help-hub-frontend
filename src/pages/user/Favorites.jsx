import ProviderCard from '../../components/providers/ProviderCard'

export default function Favorites() {
  // TODO: fetch favorites from API
  const favorites = []

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold text-gray-900">Saved Providers</h1>
      {favorites.length === 0 ? (
        <div className="card p-12 text-center text-gray-400">
          <p className="text-3xl mb-3">❤️</p>
          <p className="font-medium text-gray-600">No saved providers yet</p>
          <p className="text-sm mt-1">Browse providers and tap the heart to save them here.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {favorites.map(p => <ProviderCard key={p._id} provider={p} />)}
        </div>
      )}
    </div>
  )
}
