import ReviewCard from '../reviews/ReviewCard'

export default function RecentReviews({ reviews = [] }) {
  if (!reviews.length) {
    return <p className="text-sm text-gray-400">No recent reviews.</p>
  }

  return (
    <div className="space-y-3">
      {reviews.slice(0, 5).map(review => (
        <ReviewCard key={review._id} review={review} />
      ))}
    </div>
  )
}
