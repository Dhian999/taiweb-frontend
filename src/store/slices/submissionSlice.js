import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import submissionService from "../../services/submissionService"

export const submitAnswer = createAsyncThunk(
  "submissions/submitAnswer",
  async (submissionData, { rejectWithValue }) => {
    try {
      const response = await submissionService.submitAnswer(submissionData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to submit answer")
    }
  },
)

export const fetchSubmissions = createAsyncThunk(
  "submissions/fetchSubmissions",
  async (assignmentId, { rejectWithValue }) => {
    try {
      const response = await submissionService.getSubmissions(assignmentId)
      return response
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch submissions")
    }
  },
)

export const fetchStudentSubmission = createAsyncThunk(
  "submissions/fetchStudentSubmission",
  async (assignmentId, { rejectWithValue }) => {
    try {
      const response = await submissionService.getStudentSubmission(assignmentId)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch submission")
    }
  },
)

export const markAsReviewed = createAsyncThunk(
  "submissions/markAsReviewed",
  async (submissionId, { rejectWithValue }) => {
    try {
      const response = await submissionService.markAsReviewed(submissionId)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to mark as reviewed")
    }
  },
)

const initialState = {
  submissions: [],
  studentSubmissions: {},
  currentSubmission: null,
  loading: false,
  error: null,
}

const submissionSlice = createSlice({
  name: "submissions",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    setCurrentSubmission: (state, action) => {
      state.currentSubmission = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitAnswer.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(submitAnswer.fulfilled, (state, action) => {
        state.loading = false
        const assignmentId = action.payload.assignmentId
        state.studentSubmissions[assignmentId] = action.payload
      })
      .addCase(submitAnswer.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(fetchSubmissions.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchSubmissions.fulfilled, (state, action) => {
        state.loading = false
        state.submissions = action.payload.data
      })
      .addCase(fetchSubmissions.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(fetchStudentSubmission.fulfilled, (state, action) => {
        const assignmentId = action?.payload?.assignmentId
        state.studentSubmissions[assignmentId] = action?.payload
      })
      .addCase(markAsReviewed.fulfilled, (state, action) => {
        const index = state.submissions.findIndex((s) => s._id === action.payload._id)
        if (index !== -1) {
          state.submissions[index] = action.payload
        }
      })
  },
})

export const { clearError, setCurrentSubmission } = submissionSlice.actions
export default submissionSlice.reducer
