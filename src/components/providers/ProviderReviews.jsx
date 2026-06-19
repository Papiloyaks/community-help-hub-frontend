import ReviewCard from '../reviews/ReviewCard'
import Loader from '../common/Loader'

export default function ProviderReviews({ reviews = [], loading }) {
  if (loading) return <Loader />
  if (!reviews.length) return <p className="text-sm text-gray-500">No reviews yet.</p>

  return (
    <div className="space-y-4">
      {reviews.map(review => (
        <ReviewCard key={review._id} review={review} />
      ))}
    </div>
  )
}
