import api from "./api"

const submissionService = {
  submitAnswer: async (submissionData) => {
    const response = await api.post("/submissions", submissionData)
    return response.data
  },

  getSubmissions: async (assignmentId) => {
    const response = await api.get(`/submissions/${assignmentId}`)
    return response.data
  },

  getStudentSubmission: async (assignmentId) => {
    const response = await api.get(`/submissions/student/${assignmentId}`)
    return response.data
  },

  markAsReviewed: async (submissionId) => {
    const response = await api.put(`/submissions/${submissionId}/review`)
    return response.data
  },
}

export default submissionService
