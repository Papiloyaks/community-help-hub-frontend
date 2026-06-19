// ProviderDetails.jsx
export function ProviderDetails({ provider }) {
  return (
    <div className="card p-6">
      <h2 className="font-semibold text-gray-900 mb-2">About</h2>
      <p className="text-sm text-gray-600 leading-relaxed">{provider?.bio || 'No bio yet.'}</p>
    </div>
  )
}
