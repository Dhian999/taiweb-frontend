import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import assignmentService from "../../services/assignmentService"

// Async thunks
export const fetchAssignments = createAsyncThunk(
  "assignments/fetchAssignments",
  async (filters = {}, { rejectWithValue }) => {
    try {
      const response = await assignmentService.getAssignments(filters)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch assignments")
    }
  },
)

export const createAssignment = createAsyncThunk(
  "assignments/createAssignment",
  async (assignmentData, { rejectWithValue }) => {
    try {
      const response = await assignmentService.createAssignment(assignmentData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to create assignment")
    }
  },
)

export const updateAssignment = createAsyncThunk(
  "assignments/updateAssignment",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await assignmentService.updateAssignment(id, data)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to update assignment")
    }
  },
)

export const deleteAssignment = createAsyncThunk("assignments/deleteAssignment", async (id, { rejectWithValue }) => {
  try {
    await assignmentService.deleteAssignment(id)
    return id
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to delete assignment")
  }
})

export const updateAssignmentStatus = createAsyncThunk(
  "assignments/updateAssignmentStatus",
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const response = await assignmentService.updateAssignmentStatus(id, status)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to update assignment status")
    }
  },
)

const initialState = {
  assignments: [],
  currentAssignment: null,
  loading: false,
  error: null,
  filters: {
    status: "",
  },
}

const assignmentSlice = createSlice({
  name: "assignments",
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload }
    },
    clearError: (state) => {
      state.error = null
    },
    setCurrentAssignment: (state, action) => {
      state.currentAssignment = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAssignments.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchAssignments.fulfilled, (state, action) => {
        state.loading = false
        state.assignments = action.payload
      })
      .addCase(fetchAssignments.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Create assignment
      .addCase(createAssignment.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createAssignment.fulfilled, (state, action) => {
        state.loading = false
        state.assignments.unshift(action.payload)
      })
      .addCase(createAssignment.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(updateAssignment.fulfilled, (state, action) => {
        const index = state.assignments.findIndex((a) => a._id === action.payload._id)
        if (index !== -1) {
          state.assignments[index] = action.payload
        }
      })
      .addCase(deleteAssignment.fulfilled, (state, action) => {
        state.assignments = state.assignments.filter((a) => a._id !== action.payload)
      })
      .addCase(updateAssignmentStatus.fulfilled, (state, action) => {
        const index = state.assignments.findIndex((a) => a._id === action.payload._id)
        if (index !== -1) {
          state.assignments[index] = action.payload
        }
      })
  },
})

export const { setFilters, clearError, setCurrentAssignment } = assignmentSlice.actions
export default assignmentSlice.reducer
