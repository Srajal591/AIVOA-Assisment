/**
 * Chat API Service
 * AI Chat endpoints powered by LangGraph + Groq
 */
import api from './api'

export const chatApi = {
  /**
   * Send message to AI agent
   */
  sendMessage: (data) =>
    api.post('/chat', data).then((r) => r.data),

  /**
   * Check chat service health
   */
  healthCheck: () =>
    api.get('/chat/health').then((r) => r.data),
}
