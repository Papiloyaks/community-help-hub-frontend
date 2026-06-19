export default function ProviderPortfolio({ items = [] }) {
  if (!items.length) return <p className="text-sm text-gray-500">No portfolio items yet.</p>

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {items.map(item => (
        <div key={item._id} className="aspect-square rounded-xl overflow-hidden bg-gray-100">
          <img src={item.url} alt={item.caption || ''} className="w-full h-full object-cover" />
        </div>
      ))}
    </div>
  )
}
