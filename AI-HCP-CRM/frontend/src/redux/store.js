/**
 * Redux Store Configuration
 * Central state management for AI First CRM
 */
import { configureStore } from '@reduxjs/toolkit'
import interactionReducer from './features/interactionSlice'
import chatReducer from './features/chatSlice'
import hcpReducer from './features/hcpSlice'
import dashboardReducer from './features/dashboardSlice'

export const store = configureStore({
  reducer: {
    interactions: interactionReducer,
    chat: chatReducer,
    hcp: hcpReducer,
    dashboard: dashboardReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore dates in Redux state (we store as strings)
        ignoredActions: ['interactions/setFormData'],
      },
    }),
})

export default store
