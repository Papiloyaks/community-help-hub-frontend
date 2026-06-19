export default function AnalyticsCard({ title, children }) {
  return (
    <div className="card p-5">
      <h3 className="text-sm font-medium text-gray-700 mb-4">{title}</h3>
      {children}
    </div>
  )
}
