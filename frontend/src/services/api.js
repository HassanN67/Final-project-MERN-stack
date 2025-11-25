// src/services/api.js
const API_BASE_URL = 'http://localhost:5000/api'

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL
    console.log('🔧 API Base URL:', this.baseURL)
  }

  async request(endpoint, options = {}) {
    // Construct the full URL properly
    const cleanEndpoint = endpoint.replace(/^\//, '') // Remove leading slash if present
    const url = `${this.baseURL}/${cleanEndpoint}`
    
    console.log('🌐 API Request:', {
      url,
      method: options.method || 'GET',
      body: options.body
    })

    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    }

    // Add auth token if available
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    // Add body if present (for POST, PUT, PATCH)
    if (options.body && typeof options.body === 'object') {
      config.body = JSON.stringify(options.body)
    }

    try {
      const response = await fetch(url, config)
      
      console.log('📡 API Response:', {
        status: response.status,
        statusText: response.statusText,
        url: response.url
      })

      // Handle non-JSON responses
      const contentType = response.headers.get('content-type')
      if (!contentType || !contentType.includes('application/json')) {
        const text = await response.text()
        
        if (response.ok) {
          return { success: true, data: text, status: response.status }
        } else {
          if (response.status === 404) {
            throw new Error(`Route not found: ${url}`)
          }
          throw new Error(`Server returned ${response.status}: ${text.substring(0, 100)}`)
        }
      }

      // Parse JSON response
      const data = await response.json()

      if (!response.ok) {
        const errorMessage = data.message || data.error || `Request failed with status ${response.status}`
        const error = new Error(errorMessage)
        error.status = response.status
        error.data = data
        throw error
      }

      console.log('✅ API Success:', data)
      return data

    } catch (error) {
      console.error('❌ API Request failed:', {
        url,
        error: error.message,
        status: error.status
      })

      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        throw new Error('Network error: Unable to connect to server. Please check your connection.')
      }

      throw error
    }
  }

  // ===== GENERIC HTTP METHODS =====
  async get(endpoint, params = {}) {
    const queryParams = new URLSearchParams(params).toString()
    const fullEndpoint = queryParams ? `${endpoint}?${queryParams}` : endpoint
    return this.request(fullEndpoint)
  }

  async post(endpoint, data) {
    return this.request(endpoint, {
      method: 'POST',
      body: data
    })
  }

  async put(endpoint, data) {
    return this.request(endpoint, {
      method: 'PUT',
      body: data
    })
  }

  async patch(endpoint, data) {
    return this.request(endpoint, {
      method: 'PATCH',
      body: data
    })
  }

  async delete(endpoint) {
    return this.request(endpoint, {
      method: 'DELETE'
    })
  }

  // ===== AUTHENTICATION METHODS =====
  async login(credentials) {
    return this.request('auth/login', {
      method: 'POST',
      body: credentials
    })
  }

  async register(userData) {
    return this.request('auth/register', {
      method: 'POST',
      body: userData
    })
  }

  async getProfile() {
    return this.request('auth/me')
  }

  async updateProfile(profileData) {
    return this.request('auth/profile', {
      method: 'PUT',
      body: profileData
    })
  }

  async changePassword(passwordData) {
    return this.request('auth/password', {
      method: 'PUT',
      body: passwordData
    })
  }

  // ===== PRODUCT METHODS =====
  async getProducts(filters = {}) {
    const queryParams = new URLSearchParams(filters).toString()
    const endpoint = queryParams ? `products?${queryParams}` : 'products'
    console.log('🔧 getProducts calling endpoint:', endpoint)
    return this.request(endpoint)
  }

  async getProductById(id) {
    return this.request(`products/${id}`)
  }

  async getFeaturedProducts() {
    return this.request('products/featured')
  }

  async searchProducts(query) {
    return this.request(`products/search?q=${encodeURIComponent(query)}`)
  }

  async createProduct(productData) {
    return this.request('products', {
      method: 'POST',
      body: productData
    })
  }

  async updateProduct(id, productData) {
    return this.request(`products/${id}`, {
      method: 'PUT',
      body: productData
    })
  }

  async deleteProduct(id) {
    return this.request(`products/${id}`, {
      method: 'DELETE'
    })
  }

  // ===== CART METHODS =====
  async getCart() {
    return this.request('cart')
  }

  async addToCart(productId, quantity = 1) {
    return this.request('cart/add', {
      method: 'POST',
      body: { productId, quantity }
    })
  }

  async updateCartItem(itemId, quantity) {
    return this.request(`cart/update/${itemId}`, {
      method: 'PUT',
      body: { quantity }
    })
  }

  async removeFromCart(itemId) {
    return this.request(`cart/remove/${itemId}`, {
      method: 'DELETE'
    })
  }

  async clearCart() {
    return this.request('cart/clear', {
      method: 'DELETE'
    })
  }

  // ===== ORDER METHODS =====
  async createOrder(orderData) {
    return this.request('orders', {
      method: 'POST',
      body: orderData
    })
  }

  async getOrders(filters = {}) {
    const queryParams = new URLSearchParams(filters).toString()
    const endpoint = queryParams ? `orders?${queryParams}` : 'orders'
    return this.request(endpoint)
  }

  async getOrderById(id) {
    return this.request(`orders/${id}`)
  }

  async updateOrderStatus(id, status) {
    return this.request(`orders/${id}/status`, {
      method: 'PUT',
      body: { status }
    })
  }

  // ===== UTILITY METHODS =====
  async healthCheck() {
    return this.request('health')
  }

  // Method to handle file uploads
  async uploadFile(endpoint, formData) {
    const url = `${this.baseURL}/${endpoint.replace(/^\//, '')}`
    
    const config = {
      method: 'POST',
      body: formData,
      headers: {
        'Authorization': localStorage.getItem('token') ? `Bearer ${localStorage.getItem('token')}` : '',
      },
    }

    try {
      const response = await fetch(url, config)
      return await response.json()
    } catch (error) {
      console.error('File upload failed:', error)
      throw error
    }
  }

  // Method to set auth token
  setToken(token) {
    localStorage.setItem('token', token)
  }

  // Method to remove auth token (logout)
  removeToken() {
    localStorage.removeItem('token')
  }

  // Method to check if user is authenticated
  isAuthenticated() {
    return !!localStorage.getItem('token')
  }
}

// Create and export a singleton instance
const apiService = new ApiService()

// Export both the instance and the class for flexibility
export { apiService, ApiService }