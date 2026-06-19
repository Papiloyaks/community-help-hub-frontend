import { useState, useEffect } from 'react'
import { reviewService } from '../services/reviewService'

export function useReviews(providerId = null) {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetch = async () => {
      try {
        setLoading(true)
        const data = providerId
          ? await reviewService.getByProvider(providerId)
          : await reviewService.getMyReviews()
        setReviews(data)
      } catch (err) {
        setError(err.message || 'Failed to load reviews')
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [providerId])

  const addReview = (review) => setReviews(prev => [review, ...prev])
  const removeReview = (id) => setReviews(prev => prev.filter(r => r._id !== id))

  return { reviews, loading, error, addReview, removeReview }
}
