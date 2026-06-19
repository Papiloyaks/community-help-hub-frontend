import api from './api'

export const reviewService = {
  getByProvider: (providerId, params) => api.get(`/reviews/provider/${providerId}`, { params }),
  getMyReviews: () => api.get('/reviews/me'),
  create: (data) => api.post('/reviews', data),
  update: (id, data) => api.put(`/reviews/${id}`, data),
  delete: (id) => api.delete(`/reviews/${id}`),
}
