import api from './api'
import toast from 'react-hot-toast'

export const orderService = {
  async createOrder(orderData) {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      toast.success('Order placed successfully!')
      return {
        _id: Math.random().toString(36).substr(2, 9).toUpperCase(),
        ...orderData,
        status: 'pending',
        createdAt: new Date().toISOString()
      }
    } catch (error) {
      toast.error(error.message || 'Failed to create order')
      throw error
    }
  },

  async getOrders() {
    try {
      await new Promise(resolve => setTimeout(resolve, 800))
      return []
    } catch (error) {
      console.error('Failed to get orders:', error)
      return []
    }
  },

  async getOrderById(id) {
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      // Return mock order data
      return {
        _id: id,
        status: 'processing',
        total: 149.99,
        items: [],
        createdAt: new Date().toISOString()
      }
    } catch (error) {
      throw error
    }
  },

  async updateOrderStatus(id, status) {
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      toast.success('Order status updated!')
      return { success: true }
    } catch (error) {
      toast.error(error.message || 'Failed to update order status')
      throw error
    }
  },

  async cancelOrder(id) {
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      toast.success('Order cancelled successfully')
      return { success: true }
    } catch (error) {
      toast.error(error.message || 'Failed to cancel order')
      throw error
    }
  }
}