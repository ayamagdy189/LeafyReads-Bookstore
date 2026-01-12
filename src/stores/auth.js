import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/services/api'

export const useAuthStore = defineStore('auth', () => {
  const isAuthenticated = ref(false)
  const user = ref(null)

  // Load user from localStorage on initialization
  const loadUser = () => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      user.value = JSON.parse(storedUser)
      isAuthenticated.value = true
    }
  }

  // Computed property to check if user is admin
  const isAdmin = computed(() => {
    return user.value?.role === 'admin'
  })

  // Computed property to check if user is customer
  const isCustomer = computed(() => {
    return user.value?.role === 'customer'
  })

  const login = async (username, password) => {
    try {
      // Get all users from the API
      const response = await api.get('/users')
      const users = response.data

      // Find user by username and password
      const foundUser = users.find(
        u => u.username === username && u.password === password
      )

      if (foundUser) {
        // Don't store password in user object
        const { password: _, ...userData } = foundUser
        user.value = userData
        isAuthenticated.value = true
        localStorage.setItem('user', JSON.stringify(userData))
        return { success: true, user: userData }
      } else {
        return { success: false, error: 'Invalid username or password' }
      }
    } catch (error) {
      console.error('Login error:', error)
      return { success: false, error: 'Login failed. Please try again.' }
    }
  }

  const logout = () => {
    isAuthenticated.value = false
    user.value = null
    localStorage.removeItem('user')
  }

  // Initialize on store creation
  loadUser()

  return {
    isAuthenticated,
    user,
    isAdmin,
    isCustomer,
    login,
    logout,
    loadUser
  }
})



