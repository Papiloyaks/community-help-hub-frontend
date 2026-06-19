import { useState } from 'react'
import { RiStarFill, RiStarLine } from 'react-icons/ri'
import Button from '../common/Button'

export default function ReviewForm({ onSubmit, loading }) {
  const [rating, setRating] = useState(0)
  const [hover, setHover] = useState(0)
  const [comment, setComment] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!rating) return
    onSubmit({ rating, comment })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="text-sm font-medium text-gray-700 mb-1.5 block">Your rating</label>
        <div className="flex gap-1">
          {Array.from({ length: 5 }).map((_, i) => {
            const val = i + 1
            const filled = val <= (hover || rating)
            return (
              <button
                key={i}
                type="button"
                onClick={() => setRating(val)}
                onMouseEnter={() => setHover(val)}
                onMouseLeave={() => setHover(0)}
                className="transition-transform hover:scale-110"
              >
                {filled
                  ? <RiStarFill size={24} className="text-amber-400" />
                  : <RiStarLine size={24} className="text-gray-300" />
                }
              </button>
            )
          })}
        </div>
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700 mb-1.5 block">Comment (optional)</label>
        <textarea
          value={comment}
          onChange={e => setComment(e.target.value)}
          rows={3}
          placeholder="Share your experience…"
          className="input resize-none"
        />
      </div>
      <Button type="submit" loading={loading} disabled={!rating}>
        Submit Review
      </Button>
    </form>
  )
}
