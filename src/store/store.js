import { configureStore } from "@reduxjs/toolkit"
import authReducer from "./slices/authSlice"
import assignmentReducer from "./slices/assignmentSlice"
import submissionReducer from "./slices/submissionSlice"

export const store = configureStore({
  reducer: {
    auth: authReducer,
    assignments: assignmentReducer,
    submissions: submissionReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST"],
      },
    }),
})
