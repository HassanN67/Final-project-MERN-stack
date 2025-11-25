// src/services/productService.js
import { apiService } from './api'

const productService = {
  // Get all products with optional filters
  async getAll(filters = {}) {
    try {
      console.log('🔄 Fetching products with filters:', filters)
      // Use the specific method that includes /api prefix
      const response = await apiService.getProducts(filters)
      console.log('✅ Products fetched successfully:', response)
      return response
    } catch (error) {
      console.error('❌ Failed to fetch products:', error)
      throw error
    }
  },

  // Get product by ID
  async getById(id) {
    try {
      console.log(`🔄 Fetching product ${id}...`)
      // Use the specific method that includes /api prefix
      const response = await apiService.getProductById(id)
      console.log('✅ Product fetched:', response)
      return response
    } catch (error) {
      console.error(`❌ Failed to fetch product ${id}:`, error)
      throw error
    }
  },

  // Get featured products
  async getFeatured() {
    try {
      console.log('🔄 Fetching featured products...')
      // Use the specific method that includes /api prefix
      const response = await apiService.getFeaturedProducts()
      console.log('✅ Featured products fetched:', response)
      return response
    } catch (error) {
      console.error('❌ Failed to fetch featured products:', error)
      throw error
    }
  },

  // Search products
  async search(query) {
    try {
      console.log(`🔍 Searching products for: ${query}`)
      // Use the specific method that includes /api prefix
      const response = await apiService.searchProducts(query)
      console.log('✅ Search results:', response)
      return response
    } catch (error) {
      console.error('❌ Search failed:', error)
      throw error
    }
  },

  // Get products by category
  async getByCategory(category) {
    try {
      console.log(`🔄 Fetching products for category: ${category}`)
      const response = await apiService.getProducts({ category })
      console.log('✅ Category products fetched:', response)
      return response
    } catch (error) {
      console.error(`❌ Failed to fetch products for category ${category}:`, error)
      throw error
    }
  },

  // Admin methods
  async create(productData) {
    try {
      console.log('🔄 Creating new product...')
      const response = await apiService.createProduct(productData)
      console.log('✅ Product created:', response)
      return response
    } catch (error) {
      console.error('❌ Failed to create product:', error)
      throw error
    }
  },

  async update(id, productData) {
    try {
      console.log(`🔄 Updating product ${id}...`)
      const response = await apiService.updateProduct(id, productData)
      console.log('✅ Product updated:', response)
      return response
    } catch (error) {
      console.error(`❌ Failed to update product ${id}:`, error)
      throw error
    }
  },

  async delete(id) {
    try {
      console.log(`🔄 Deleting product ${id}...`)
      const response = await apiService.deleteProduct(id)
      console.log('✅ Product deleted:', response)
      return response
    } catch (error) {
      console.error(`❌ Failed to delete product ${id}:`, error)
      throw error
    }
  }
}

export { productService }