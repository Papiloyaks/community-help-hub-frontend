export function generateStars(rating, max = 5) {
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5 ? 1 : 0
  const empty = max - full - half
  return { full, half, empty, total: max }
}

export function ratingLabel(rating) {
  if (rating >= 4.5) return 'Excellent'
  if (rating >= 4.0) return 'Very Good'
  if (rating >= 3.0) return 'Good'
  if (rating >= 2.0) return 'Fair'
  return 'Poor'
}
