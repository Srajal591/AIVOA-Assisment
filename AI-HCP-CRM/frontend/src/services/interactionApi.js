/**
 * Interaction API Service
 * All API calls related to HCP interactions
 *
 * Backend routes:
 *   GET  /interactions          → list all (top-level, no prefix conflict)
 *   GET  /interaction/stats     → dashboard stats
 *   GET  /interaction/{id}      → single interaction
 *   POST /interaction           → create
 *   PUT  /interaction/{id}      → update
 *   DELETE /interaction/{id}    → delete
 */
import api from './api'

export const interactionApi = {
  /**
   * Get all interactions (uses top-level /interactions route)
   */
  getAll: (params = {}) =>
    api.get('/interactions', { params }).then((r) => r.data),

  /**
   * Get single interaction by ID
   */
  getById: (id) =>
    api.get(`/interaction/${id}`).then((r) => r.data),

  /**
   * Create new interaction
   */
  create: (data) =>
    api.post('/interaction', data).then((r) => r.data),

  /**
   * Update interaction
   */
  update: (id, data) =>
    api.put(`/interaction/${id}`, data).then((r) => r.data),

  /**
   * Delete interaction
   */
  delete: (id) =>
    api.delete(`/interaction/${id}`).then((r) => r.data),

  /**
   * Get dashboard stats (uses /interaction/stats — static route declared
   * before /{id} in the router so there's no conflict)
   */
  getStats: () =>
    api.get('/interaction/stats').then((r) => r.data),
}
