// Task API service
import api from './api'

const taskService = {
  // Get all tasks
  getTasks: async () => {
    return await api.get('/tasks')
  },

  // Create a new task
  createTask: async (taskData) => {
    return await api.post('/tasks', taskData)
  },

  // Update an existing task
  updateTask: async (id, updates) => {
    return await api.put(`/tasks/${id}`, updates)
  },

  // Delete a task
  deleteTask: async (id) => {
    return await api.delete(`/tasks/${id}`)
  },

  // Get bottleneck analytics
  getBottlenecks: async () => {
    return await api.get('/tasks/bottlenecks')
  }
}

export default taskService
