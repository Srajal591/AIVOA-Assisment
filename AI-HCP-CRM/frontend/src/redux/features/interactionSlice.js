/**
 * Interaction Redux Slice
 * Manages state for interaction list, creation, and editing
 */
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { interactionApi } from '../../services/interactionApi'
import toast from 'react-hot-toast'

// ─── Async Thunks ────────────────────────────────────────────────────

export const fetchInteractions = createAsyncThunk(
  'interactions/fetchAll',
  async (params = {}, { rejectWithValue }) => {
    try {
      return await interactionApi.getAll(params)
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message)
    }
  }
)

export const fetchInteractionById = createAsyncThunk(
  'interactions/fetchById',
  async (id, { rejectWithValue }) => {
    try {
      return await interactionApi.getById(id)
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message)
    }
  }
)

export const createInteraction = createAsyncThunk(
  'interactions/create',
  async (data, { rejectWithValue }) => {
    try {
      const result = await interactionApi.create(data)
      toast.success('Interaction logged successfully!')
      return result
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message)
    }
  }
)

export const updateInteraction = createAsyncThunk(
  'interactions/update',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const result = await interactionApi.update(id, data)
      toast.success('Interaction updated!')
      return result
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message)
    }
  }
)

export const deleteInteraction = createAsyncThunk(
  'interactions/delete',
  async (id, { rejectWithValue }) => {
    try {
      await interactionApi.delete(id)
      toast.success('Interaction deleted.')
      return id
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message)
    }
  }
)

// ─── Initial State ───────────────────────────────────────────────────

const initialState = {
  items: [],
  total: 0,
  selected: null,
  formData: null,        // Pre-filled form data from AI
  isLoading: false,
  isSubmitting: false,
  error: null,
}

// ─── Slice ───────────────────────────────────────────────────────────

const interactionSlice = createSlice({
  name: 'interactions',
  initialState,
  reducers: {
    // Set form data from AI extraction (for auto-fill)
    setFormData: (state, action) => {
      state.formData = action.payload
    },
    clearFormData: (state) => {
      state.formData = null
    },
    clearSelected: (state) => {
      state.selected = null
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    // Fetch all
    builder
      .addCase(fetchInteractions.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchInteractions.fulfilled, (state, action) => {
        state.isLoading = false
        state.items = action.payload.items || []
        state.total = action.payload.total || 0
      })
      .addCase(fetchInteractions.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })

    // Fetch by ID
    builder
      .addCase(fetchInteractionById.fulfilled, (state, action) => {
        state.selected = action.payload
      })

    // Create
    builder
      .addCase(createInteraction.pending, (state) => {
        state.isSubmitting = true
      })
      .addCase(createInteraction.fulfilled, (state, action) => {
        state.isSubmitting = false
        state.items.unshift(action.payload)
        state.total += 1
        state.formData = null
      })
      .addCase(createInteraction.rejected, (state, action) => {
        state.isSubmitting = false
        state.error = action.payload
      })

    // Update
    builder
      .addCase(updateInteraction.fulfilled, (state, action) => {
        const idx = state.items.findIndex((i) => i.id === action.payload.id)
        if (idx !== -1) state.items[idx] = action.payload
        if (state.selected?.id === action.payload.id) {
          state.selected = action.payload
        }
      })

    // Delete
    builder
      .addCase(deleteInteraction.fulfilled, (state, action) => {
        state.items = state.items.filter((i) => i.id !== action.payload)
        state.total -= 1
      })
  },
})

export const { setFormData, clearFormData, clearSelected, clearError } =
  interactionSlice.actions

export default interactionSlice.reducer
