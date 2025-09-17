import api from "./api"

const authService = {
  login: async (credentials) => {
    const response = await api.post("/auth/login", credentials)
    return response.data
  },

  register: async (userData) => {
    const response = await api.post("/auth/register", userData)
    return response.data
  },

  getCurrentUser: async () => {
 const token = localStorage.getItem("token")
    if (!token) {
      throw new Error("No token found")
    }
    return { user: JSON.parse(localStorage.getItem("user") || "{}") }
  },

  logout: () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
  },
}

export default authService
