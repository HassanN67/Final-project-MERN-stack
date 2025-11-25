import { apiService } from './api'

const authService = {
  // Login user
  async login(credentials) {
    try {
      console.log('🔐 Attempting login...')
      const response = await apiService.login(credentials)
      
      if (response.token) {
        localStorage.setItem('token', response.token)
        localStorage.setItem('user', JSON.stringify(response.user))
        console.log('✅ Login successful')
      }
      
      return response
    } catch (error) {
      console.error('Login failed:', error.message)
      throw error
    }
  },

  // Register user
  async register(userData) {
    try {
      console.log('👤 Attempting registration...')
      const response = await apiService.register(userData)
      
      if (response.token) {
        localStorage.setItem('token', response.token)
        localStorage.setItem('user', JSON.stringify(response.user))
        console.log('✅ Registration successful')
      }
      
      return response
    } catch (error) {
      console.error('Registration failed:', error.message)
      throw error
    }
  },

  // Get user profile
  async getProfile() {
    try {
      const response = await apiService.getProfile()
      return response
    } catch (error) {
      console.error('Profile fetch failed:', error.message)
      throw error
    }
  },

  // Update user profile
  async updateProfile(profileData) {
    try {
      const response = await apiService.updateProfile(profileData)
      // Update local user data if needed
      if (response.user) {
        localStorage.setItem('user', JSON.stringify(response.user))
      }
      return response
    } catch (error) {
      console.error('Profile update failed:', error.message)
      throw error
    }
  },

  // Change password
  async changePassword(passwordData) {
    try {
      const response = await apiService.changePassword(passwordData)
      return response
    } catch (error) {
      console.error('Password change failed:', error.message)
      throw error
    }
  },

  // Logout user
  logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    localStorage.removeItem('cart')
    console.log('👋 User logged out')
  },

  // Check if user is authenticated
  isAuthenticated() {
    return !!localStorage.getItem('token')
  },

  // Get current user
  getCurrentUser() {
    const user = localStorage.getItem('user')
    return user ? JSON.parse(user) : null
  },

  // Get token
  getToken() {
    return localStorage.getItem('token')
  }
}

export { authService }