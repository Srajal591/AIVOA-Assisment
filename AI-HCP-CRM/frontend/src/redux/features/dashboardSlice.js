/**
 * Dashboard Redux Slice
 * Manages dashboard stats and recent activity
 */
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { interactionApi } from '../../services/interactionApi'

export const fetchDashboardStats = createAsyncThunk(
  'dashboard/fetchStats',
  async (_, { rejectWithValue }) => {
    try {
      return await interactionApi.getStats()
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message)
    }
  }
)

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState: {
    stats: {
      total_interactions: 0,
      total_hcps: 0,
      positive_sentiment: 0,
      negative_sentiment: 0,
      upcoming_followups: 0,
      recent_interactions: [],
    },
    isLoading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardStats.pending, (state) => {
        state.isLoading = true
      })
      .addCase(fetchDashboardStats.fulfilled, (state, action) => {
        state.isLoading = false
        state.stats = action.payload
      })
      .addCase(fetchDashboardStats.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
  },
})

export default dashboardSlice.reducer
