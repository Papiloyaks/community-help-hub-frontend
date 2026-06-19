import { RiStarFill, RiStarLine } from 'react-icons/ri'
import { timeAgo } from '../../utils/formatDate'

export default function ReviewCard({ review }) {
  const { author, rating, comment, createdAt } = review

  return (
    <div className="card p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center shrink-0">
            <span className="text-sm font-semibold text-primary-700">
              {author?.name?.[0] || '?'}
            </span>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">{author?.name || 'Anonymous'}</p>
            <p className="text-xs text-gray-400">{timeAgo(createdAt)}</p>
          </div>
        </div>
        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            i < rating
              ? <RiStarFill key={i} size={14} className="text-amber-400" />
              : <RiStarLine key={i} size={14} className="text-gray-300" />
          ))}
        </div>
      </div>
      {comment && (
        <p className="mt-3 text-sm text-gray-600 leading-relaxed">{comment}</p>
      )}
    </div>
  )
}
