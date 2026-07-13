/**
 * useChat hook
 * Manages AI chat state and message sending
 */
import { useDispatch, useSelector } from 'react-redux'
import { useCallback } from 'react'
import {
  sendChatMessage,
  addUserMessage,
  clearChat,
  clearExtractedEntities,
} from '../redux/features/chatSlice'
import { setFormData } from '../redux/features/interactionSlice'

export const useChat = () => {
  const dispatch = useDispatch()
  const { messages, extractedEntities, suggestions, isTyping, error } =
    useSelector((state) => state.chat)

  /**
   * Send a message to the AI agent
   */
  const sendMessage = useCallback(
    async (text) => {
      if (!text.trim()) return

      // Add user message to chat immediately
      dispatch(addUserMessage(text))

      // Build conversation history for context
      const history = messages.slice(-10).map((m) => ({
        role: m.role,
        content: m.content,
      }))

      // Send to backend
      const result = await dispatch(sendChatMessage({ message: text, history }))
      return result
    },
    [dispatch, messages]
  )

  /**
   * Apply extracted entities to the interaction form
   */
  const applyToForm = useCallback(() => {
    if (extractedEntities) {
      dispatch(setFormData(extractedEntities))
      dispatch(clearExtractedEntities())
    }
  }, [dispatch, extractedEntities])

  /**
   * Reset the chat session
   */
  const resetChat = useCallback(() => dispatch(clearChat()), [dispatch])

  return {
    messages,
    extractedEntities,
    suggestions,
    isTyping,
    error,
    sendMessage,
    applyToForm,
    resetChat,
  }
}
