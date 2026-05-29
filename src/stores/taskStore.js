import { defineStore } from 'pinia' // bikin store di Pinia
import axios from 'axios' // komunikasi ke backend

export const useTaskStore = defineStore('task', {
  state: () => ({ 
    tasks: []
  }),
  
  getters: {
    pendingTasks: (state) => state.tasks.filter(t => t.status === 'pending'),
    completedTasks: (state) => state.tasks.filter(t => t.status === 'completed'),
    taskCount: (state) => state.tasks.length
  },
  
  actions: {
    async fetchTasks() {
      try {
        const response = await axios.get('http://localhost:3000/api/tasks')
        this.tasks = response.data
      } catch (error) {
        console.error('Failed to fetch tasks:', error)
      }
    },
    
    async addTask(taskData) {
      try {
        const response = await axios.post('http://localhost:3000/api/tasks', taskData)
        this.tasks.unshift(response.data)
        return { success: true }
      } catch (error) {
        return { success: false, error: error.response?.data?.message }
      }
    },
    
    async toggleTaskStatus(taskId, currentStatus) {
      try {
        const newStatus = currentStatus === 'pending' ? 'completed' : 'pending'
        const response = await axios.put(`http://localhost:3000/api/tasks/${taskId}`, { status: newStatus })
        const index = this.tasks.findIndex(t => t.id === taskId)
        if (index !== -1) {
          this.tasks[index] = response.data
        }
        return { success: true }
      } catch (error) {
        return { success: false, error: error.response?.data?.message }
      }
    },
    
    async deleteTask(taskId) {
      try {
        await axios.delete(`http://localhost:3000/api/tasks/${taskId}`)
        this.tasks = this.tasks.filter(t => t.id !== taskId)
        return { success: true }
      } catch (error) {
        return { success: false, error: error.response?.data?.message }
      }
    }
  }
})