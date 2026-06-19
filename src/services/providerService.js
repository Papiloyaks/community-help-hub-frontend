import api from './api'

export const providerService = {
  getAll: (params) => api.get('/providers', { params }),
  getById: (id) => api.get(`/providers/${id}`),
  getMyProfile: () => api.get('/providers/me'),
  createProfile: (data) => api.post('/providers', data),
  updateProfile: (data) => api.put('/providers/me', data),
  uploadPortfolio: (formData) => api.post('/providers/me/portfolio', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  deletePortfolioItem: (itemId) => api.delete(`/providers/me/portfolio/${itemId}`),
  getAnalytics: () => api.get('/providers/me/analytics'),
}
