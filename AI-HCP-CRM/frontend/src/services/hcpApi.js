/**
 * HCP API Service
 * All API calls related to Healthcare Professionals
 */
import api from './api'

export const hcpApi = {
  /**
   * Get all HCPs with optional search
   */
  getAll: (params = {}) =>
    api.get('/hcp', { params }).then((r) => r.data),

  /**
   * Get single HCP by ID
   */
  getById: (id) =>
    api.get(`/hcp/${id}`).then((r) => r.data),

  /**
   * Create new HCP
   */
  create: (data) =>
    api.post('/hcp', data).then((r) => r.data),

  /**
   * Update HCP
   */
  update: (id, data) =>
    api.put(`/hcp/${id}`, data).then((r) => r.data),

  /**
   * Delete HCP
   */
  delete: (id) =>
    api.delete(`/hcp/${id}`).then((r) => r.data),

  /**
   * Search HCPs
   */
  search: (query) =>
    api.get('/hcp', { params: { search: query } }).then((r) => r.data),
}
