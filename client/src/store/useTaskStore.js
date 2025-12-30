// Example Zustand hook for task management
import create from 'zustand'

export const useTaskStore = create((set) => ({
  tasks: [],
  setTasks: (t) => set({ tasks: t }),
  addTask: (t) => set((state) => ({ tasks: [...state.tasks, t] })),
  updateTask: (id, updates) =>
    set((state) => ({
      tasks: state.tasks.map((t) => (t._id === id ? { ...t, ...updates } : t))
    })),
  removeTask: (id) =>
    set((state) => ({
      tasks: state.tasks.filter((t) => t._id !== id)
    }))
}))
