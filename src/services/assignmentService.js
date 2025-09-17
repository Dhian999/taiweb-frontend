import api from "./api"

const assignmentService = {
  getAssignments: async (filters = {}) => {
    const params = new URLSearchParams()
    if (filters.status) {
      params.append("status", filters.status)
    }
    const response = await api.get(`/assignments?${params}`)
    return response.data
  },

  createAssignment: async (assignmentData) => {
    const response = await api.post("/assignments", assignmentData)
    return response.data
  },

  updateAssignment: async (id, assignmentData) => {
    const response = await api.put(`/assignments/${id}`, assignmentData)
    return response.data
  },

  deleteAssignment: async (id) => {
    const response = await api.delete(`/assignments/${id}`)
    return response.data
  },

  updateAssignmentStatus: async (id, status) => {
    console.log("Updating status for assignment", id, "to", status)
    const response = await api.put(`/assignments/${id}/status`, { status })
    return response.data
  },
}

export default assignmentService
