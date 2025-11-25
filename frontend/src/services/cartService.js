// src/services/cartService.js
import { apiService } from './api'
import { authService } from './authService'

const cartService = {
  // Get cart
  async get() {
    try {
      // For authenticated users, get cart from backend
      if (authService.isAuthenticated()) {
        const response = await apiService.getCart()
        return response
      } else {
        // For guest users, get cart from localStorage
        const guestCart = localStorage.getItem('guestCart')
        return { 
          data: guestCart ? JSON.parse(guestCart) : [],
          message: 'Guest cart loaded from localStorage'
        }
      }
    } catch (error) {
      console.error('Failed to fetch cart:', error)
      throw error
    }
  },

  // Add item to cart
  async addItem(productId, quantity = 1) {
    try {
      if (authService.isAuthenticated()) {
        const response = await apiService.addToCart(productId, quantity)
        return response
      } else {
        // For guest users, update localStorage
        const guestCart = JSON.parse(localStorage.getItem('guestCart') || '[]')
        
        // Check if item already exists
        const existingItemIndex = guestCart.findIndex(item => item.productId === productId)
        
        if (existingItemIndex > -1) {
          // Update quantity if item exists
          guestCart[existingItemIndex].quantity += quantity
        } else {
          // Add new item
          guestCart.push({ 
            _id: `guest_${Date.now()}`, // Add temporary ID for guest items
            productId, 
            quantity,
            product: { _id: productId } // Add minimal product info
          })
        }
        
        localStorage.setItem('guestCart', JSON.stringify(guestCart))
        return { 
          data: guestCart,
          message: 'Item added to guest cart'
        }
      }
    } catch (error) {
      console.error('Failed to add item to cart:', error)
      throw error
    }
  },

  // Update item quantity
  async updateItem(itemId, quantity) {
    // FIX: Check if itemId is defined
    if (!itemId) {
      throw new Error('Item ID is required')
    }

    try {
      if (authService.isAuthenticated()) {
        const response = await apiService.updateCartItem(itemId, quantity)
        return response
      } else {
        // For guest users, update localStorage
        const guestCart = JSON.parse(localStorage.getItem('guestCart') || '[]')
        const itemIndex = guestCart.findIndex(item => item._id === itemId || item.productId === itemId)
        
        if (itemIndex > -1) {
          if (quantity <= 0) {
            // Remove item if quantity is 0 or less
            guestCart.splice(itemIndex, 1)
          } else {
            // Update quantity
            guestCart[itemIndex].quantity = quantity
          }
          
          localStorage.setItem('guestCart', JSON.stringify(guestCart))
          return { 
            data: guestCart,
            message: 'Guest cart updated'
          }
        } else {
          throw new Error('Item not found in cart')
        }
      }
    } catch (error) {
      console.error('Failed to update cart item:', error)
      throw error
    }
  },

  // Remove item from cart
  async removeItem(itemId) {
    // FIX: Check if itemId is defined
    if (!itemId) {
      throw new Error('Item ID is required')
    }

    try {
      if (authService.isAuthenticated()) {
        const response = await apiService.removeFromCart(itemId)
        return response
      } else {
        // For guest users, remove from localStorage
        const guestCart = JSON.parse(localStorage.getItem('guestCart') || '[]')
        const filteredCart = guestCart.filter(item => (item._id !== itemId && item.productId !== itemId))
        
        localStorage.setItem('guestCart', JSON.stringify(filteredCart))
        return { 
          data: filteredCart,
          message: 'Item removed from guest cart'
        }
      }
    } catch (error) {
      console.error('Failed to remove item from cart:', error)
      throw error
    }
  },

  // Clear cart
  async clear() {
    try {
      if (authService.isAuthenticated()) {
        const response = await apiService.clearCart()
        return response
      } else {
        // For guest users, clear localStorage
        localStorage.setItem('guestCart', JSON.stringify([]))
        return { 
          data: [],
          message: 'Guest cart cleared'
        }
      }
    } catch (error) {
      console.error('Failed to clear cart:', error)
      throw error
    }
  },

  // Sync guest cart to backend when user logs in
  async syncGuestCart() {
    if (!authService.isAuthenticated()) return
    
    const guestCart = JSON.parse(localStorage.getItem('guestCart') || '[]')
    
    if (guestCart.length > 0) {
      try {
        // Add each guest cart item to backend cart
        for (const item of guestCart) {
          await this.addItem(item.productId, item.quantity)
        }
        
        // Clear guest cart after sync
        localStorage.removeItem('guestCart')
        console.log('✅ Guest cart synced to backend')
      } catch (error) {
        console.error('Failed to sync guest cart:', error)
      }
    }
  }
}

export { cartService }