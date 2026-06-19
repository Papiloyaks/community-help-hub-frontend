import { useReviews } from '../../hooks/useReviews'
import ReviewCard from '../../components/reviews/ReviewCard'
import Loader from '../../components/common/Loader'
import { RiStarFill } from 'react-icons/ri'

export default function ProviderReviews() {
  const { reviews, loading } = useReviews()

  const avg = reviews.length
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : null

  if (loading) return <Loader />

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-gray-900">Reviews</h1>
        {avg && (
          <div className="flex items-center gap-1.5 badge-green px-3 py-1.5">
            <RiStarFill size={14} className="text-amber-500" />
            <span className="font-semibold">{avg}</span>
            <span className="text-gray-500">({reviews.length})</span>
          </div>
        )}
      </div>

      {reviews.length === 0 ? (
        <div className="card p-12 text-center text-gray-400">
          <p className="text-3xl mb-3">⭐</p>
          <p className="font-medium text-gray-600">No reviews yet</p>
          <p className="text-sm mt-1">When customers leave reviews, they'll appear here.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map(r => <ReviewCard key={r._id} review={r} />)}
        </div>
      )}
    </div>
  )
}
