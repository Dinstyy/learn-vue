import { defineStore } from 'pinia'
import axios from 'axios'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('token') || null
  }),
  
  getters: {
    isAuthenticated: (state) => !!state.token,
    currentUser: (state) => state.user
  },
  
  actions: {
    async register(userData) {
      try {
        const response = await axios.post('http://localhost:3000/api/auth/register', userData)
        this.setAuthData(response.data)
        return { success: true }
      } catch (error) {
        return { success: false, error: error.response?.data?.message }
      }
    },
    
    async login(credentials) {
      try {
        const response = await axios.post('http://localhost:3000/api/auth/login', credentials)
        this.setAuthData(response.data)
        return { success: true }
      } catch (error) {
        return { success: false, error: error.response?.data?.message }
      }
    },
    
    setAuthData(data) {
      this.token = data.token
      this.user = data.user
      localStorage.setItem('token', data.token)
      axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`
    },
    
    logout() {
      this.token = null
      this.user = null
      localStorage.removeItem('token')
      delete axios.defaults.headers.common['Authorization']
    }
  }
})