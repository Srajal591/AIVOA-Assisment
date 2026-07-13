/**
 * Chat Redux Slice
 * Manages AI chat conversation state
 */
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { chatApi } from '../../services/chatApi'

// ─── Async Thunks ────────────────────────────────────────────────────

export const sendChatMessage = createAsyncThunk(
  'chat/sendMessage',
  async ({ message, history }, { rejectWithValue }) => {
    try {
      return await chatApi.sendMessage({
        message,
        conversation_history: history,
      })
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message)
    }
  }
)

// ─── Initial State ───────────────────────────────────────────────────

const initialState = {
  messages: [],           // Chat history displayed in UI
  extractedEntities: null, // Last extracted CRM entities
  suggestions: [],        // Suggested follow-up prompts
  isTyping: false,        // AI is processing
  error: null,
  sessionId: null,
}

// ─── Slice ───────────────────────────────────────────────────────────

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    addUserMessage: (state, action) => {
      state.messages.push({
        id: Date.now(),
        role: 'user',
        content: action.payload,
        timestamp: new Date().toISOString(),
      })
    },
    clearExtractedEntities: (state) => {
      state.extractedEntities = null
    },
    clearChat: (state) => {
      state.messages = []
      state.extractedEntities = null
      state.suggestions = []
      state.error = null
    },
    setSessionId: (state, action) => {
      state.sessionId = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendChatMessage.pending, (state) => {
        state.isTyping = true
        state.error = null
      })
      .addCase(sendChatMessage.fulfilled, (state, action) => {
        state.isTyping = false

        // Add AI response to messages
        state.messages.push({
          id: Date.now(),
          role: 'assistant',
          content: action.payload.message,
          timestamp: new Date().toISOString(),
          toolUsed: action.payload.tool_used,
          actionTaken: action.payload.action_taken,
        })

        // Update extracted entities
        if (action.payload.extracted_entities) {
          state.extractedEntities = action.payload.extracted_entities
        }

        // Update suggestions
        if (action.payload.suggestions) {
          state.suggestions = action.payload.suggestions
        }
      })
      .addCase(sendChatMessage.rejected, (state, action) => {
        state.isTyping = false
        state.error = action.payload

        // Add error message to chat
        state.messages.push({
          id: Date.now(),
          role: 'assistant',
          content: 'Sorry, I encountered an error. Please try again.',
          timestamp: new Date().toISOString(),
          isError: true,
        })
      })
  },
})

export const { addUserMessage, clearExtractedEntities, clearChat, setSessionId } =
  chatSlice.actions

export default chatSlice.reducer
