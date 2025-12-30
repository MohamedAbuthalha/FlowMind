// Authentication service
import api from './api'

const authService = {
  register: async (name, email, password) => {
    const data = await api.post('/auth/register', { name, email, password })
    return data
  },

  login: async (email, password) => {
    const data = await api.post('/auth/login', { email, password })
    if (data.token) {
      localStorage.setItem('token', data.token)
    }
    return data
  },

  logout: () => {
    localStorage.removeItem('token')
  },

  getToken: () => localStorage.getItem('token'),
  
  isAuthenticated: () => !!localStorage.getItem('token')
}

export default authService
