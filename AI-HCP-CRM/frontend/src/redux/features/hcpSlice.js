/**
 * HCP Redux Slice
 * Manages Healthcare Professional list state
 */
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { hcpApi } from '../../services/hcpApi'
import toast from 'react-hot-toast'

export const fetchHCPs = createAsyncThunk(
  'hcp/fetchAll',
  async (params = {}, { rejectWithValue }) => {
    try {
      return await hcpApi.getAll(params)
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message)
    }
  }
)

export const searchHCPs = createAsyncThunk(
  'hcp/search',
  async (query, { rejectWithValue }) => {
    try {
      return await hcpApi.search(query)
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message)
    }
  }
)

export const createHCP = createAsyncThunk(
  'hcp/create',
  async (data, { rejectWithValue }) => {
    try {
      const result = await hcpApi.create(data)
      toast.success('HCP added successfully!')
      return result
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message)
    }
  }
)

export const deleteHCP = createAsyncThunk(
  'hcp/delete',
  async (id, { rejectWithValue }) => {
    try {
      await hcpApi.delete(id)
      toast.success('HCP removed.')
      return id
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message)
    }
  }
)

const hcpSlice = createSlice({
  name: 'hcp',
  initialState: {
    items: [],
    total: 0,
    selected: null,
    isLoading: false,
    error: null,
  },
  reducers: {
    setSelected: (state, action) => {
      state.selected = action.payload
    },
    clearSelected: (state) => {
      state.selected = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHCPs.pending, (state) => {
        state.isLoading = true
      })
      .addCase(fetchHCPs.fulfilled, (state, action) => {
        state.isLoading = false
        state.items = action.payload.items || []
        state.total = action.payload.total || 0
      })
      .addCase(fetchHCPs.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      .addCase(searchHCPs.fulfilled, (state, action) => {
        state.items = action.payload.items || []
        state.total = action.payload.total || 0
      })
      .addCase(createHCP.fulfilled, (state, action) => {
        state.items.unshift(action.payload)
        state.total += 1
      })
      .addCase(deleteHCP.fulfilled, (state, action) => {
        state.items = state.items.filter((h) => h.id !== action.payload)
        state.total -= 1
      })
  },
})

export const { setSelected, clearSelected } = hcpSlice.actions
export default hcpSlice.reducer
