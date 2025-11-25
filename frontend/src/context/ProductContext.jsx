// src/context/ProductContext.jsx
import React, { createContext, useContext, useReducer, useCallback } from 'react'
import { productService } from '../services/productService'

// Create and export the context
export const ProductContext = createContext()

// Custom hook for using product context
export const useProducts = () => {
  const context = useContext(ProductContext)
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider')
  }
  return context
}

const productReducer = (state, action) => {
  switch (action.type) {
    case 'SET_PRODUCTS':
      return { ...state, products: action.payload, loading: false, error: null }
    case 'SET_FEATURED_PRODUCTS':
      return { ...state, featuredProducts: action.payload, loading: false, error: null }
    case 'SET_PRODUCT_DETAIL':
      return { ...state, productDetail: action.payload, loading: false, error: null }
    case 'SET_LOADING':
      return { ...state, loading: action.payload, error: action.payload ? null : state.error }
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false }
    case 'SET_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.payload } }
    case 'CLEAR_FILTERS':
      return { ...state, filters: {} }
    case 'SET_SORT':
      return { ...state, sort: action.payload }
    case 'USE_MOCK_DATA':
      return { 
        ...state, 
        products: action.payload.products || state.products,
        featuredProducts: action.payload.featuredProducts || state.featuredProducts,
        loading: false,
        error: null,
        usingMockData: true
      }
    case 'CLEAR_PRODUCT_DETAIL':
      return { ...state, productDetail: null }
    default:
      return state
  }
}

// Enhanced mock data matching your homepage design
const mockProducts = [
  {
    _id: '1',
    name: 'Wireless Bluetooth Headphones',
    description: 'High-quality wireless headphones with active noise cancellation and premium sound quality. Perfect for music lovers and professionals.',
    price: 99.99,
    originalPrice: 129.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=400&fit=crop',
    category: 'electronics',
    inStock: true,
    rating: 4.5,
    reviewCount: 128,
    isNew: true,
    discount: 23,
    features: ['Noise Cancellation', '30hr Battery', 'Fast Charging'],
    isFeatured: true
  },
  {
    _id: '2',
    name: 'Smart Fitness Watch',
    description: 'Advanced smartwatch with heart rate monitoring, GPS tracking, and smartphone connectivity. Track your fitness goals in style.',
    price: 199.99,
    originalPrice: 249.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=400&fit=crop',
    category: 'electronics',
    inStock: true,
    rating: 4.3,
    reviewCount: 89,
    isNew: false,
    discount: 20,
    features: ['Heart Rate Monitor', 'GPS', 'Water Resistant'],
    isFeatured: true
  },
  {
    _id: '3',
    name: 'Organic Cotton T-Shirt',
    description: 'Comfortable and sustainable organic cotton t-shirt available in multiple colors. Eco-friendly and stylish.',
    price: 29.99,
    originalPrice: 39.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=400&fit=crop',
    category: 'clothing',
    inStock: true,
    rating: 4.7,
    reviewCount: 256,
    isNew: true,
    discount: 25,
    features: ['100% Organic Cotton', 'Machine Washable', 'Multiple Colors'],
    isFeatured: true
  },
  {
    _id: '4',
    name: 'Premium Laptop Backpack',
    description: 'Durable and stylish laptop backpack with multiple compartments and USB charging port. Perfect for work and travel.',
    price: 49.99,
    originalPrice: 69.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=400&fit=crop',
    category: 'accessories',
    inStock: true,
    rating: 4.4,
    reviewCount: 167,
    isNew: false,
    discount: 29,
    features: ['Laptop Compartment', 'USB Port', 'Water Resistant'],
    isFeatured: false
  },
  {
    _id: '5',
    name: 'Wireless Gaming Mouse',
    description: 'High-performance wireless gaming mouse with RGB lighting and customizable buttons for competitive gaming.',
    price: 79.99,
    originalPrice: 99.99,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=400&fit=crop',
    category: 'electronics',
    inStock: true,
    rating: 4.6,
    reviewCount: 312,
    isNew: true,
    discount: 20,
    features: ['RGB Lighting', 'Customizable Buttons', 'Wireless'],
    isFeatured: true
  },
  {
    _id: '6',
    name: 'Stainless Steel Water Bottle',
    description: 'Eco-friendly stainless steel water bottle that keeps your drinks hot or cold for hours. BPA-free and durable.',
    price: 24.99,
    originalPrice: 34.99,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&h=400&fit=crop',
    category: 'lifestyle',
    inStock: true,
    rating: 4.8,
    reviewCount: 421,
    isNew: false,
    discount: 29,
    features: ['Insulated', 'BPA-Free', 'Eco-Friendly'],
    isFeatured: false
  }
]

const mockFeaturedProducts = mockProducts.filter(product => product.isFeatured)

export const ProductProvider = ({ children }) => {
  const [state, dispatch] = useReducer(productReducer, {
    products: [],
    featuredProducts: [],
    productDetail: null,
    loading: false,
    error: null,
    filters: {},
    sort: 'name',
    usingMockData: false
  })

  const loadProducts = useCallback(async (filters = {}) => {
    dispatch({ type: 'SET_LOADING', payload: true })
    
    try {
      // Use the general products endpoint with filters
      const response = await productService.getAll(filters)
      
      console.log('📦 Backend products response:', response)
      
      // Handle different response structures from your backend
      let products = []
      if (response.products && Array.isArray(response.products)) {
        products = response.products
      } else if (response.data && Array.isArray(response.data)) {
        products = response.data
      } else if (Array.isArray(response)) {
        products = response
      } else {
        console.warn('Unexpected products response structure:', response)
        products = []
      }
      
      // If backend doesn't support category filtering in query, do it on frontend
      if (filters.category && products.length > 0) {
        products = products.filter(product => 
          product.category && product.category.toLowerCase() === filters.category.toLowerCase()
        )
      }
      
      // If backend doesn't support search filtering in query, do it on frontend
      if (filters.search && products.length > 0) {
        const searchTerm = filters.search.toLowerCase()
        products = products.filter(product =>
          (product.name && product.name.toLowerCase().includes(searchTerm)) ||
          (product.description && product.description.toLowerCase().includes(searchTerm)) ||
          (product.category && product.category.toLowerCase().includes(searchTerm))
        )
      }
      
      dispatch({ type: 'SET_PRODUCTS', payload: products })
      return products
    } catch (error) {
      console.warn('Failed to load products from backend, using mock data:', error.message)
      
      // Fallback to filtering mock data
      let filteredProducts = [...mockProducts]
      
      // Apply search filter to mock data
      if (filters.search) {
        const searchTerm = filters.search.toLowerCase()
        filteredProducts = filteredProducts.filter(product =>
          product.name.toLowerCase().includes(searchTerm) ||
          product.description.toLowerCase().includes(searchTerm) ||
          product.category.toLowerCase().includes(searchTerm)
        )
      }
      
      // Apply category filter to mock data
      if (filters.category) {
        filteredProducts = filteredProducts.filter(product => 
          product.category.toLowerCase() === filters.category.toLowerCase()
        )
      }
      
      dispatch({ type: 'USE_MOCK_DATA', payload: { products: filteredProducts } })
      return filteredProducts
    }
  }, [])

  const loadFeaturedProducts = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true })
    
    try {
      const response = await productService.getFeatured()
      
      console.log('⭐ Backend featured products response:', response)
      
      // Handle different response structures from your backend
      let featuredProducts = []
      if (response.products && Array.isArray(response.products)) {
        featuredProducts = response.products
      } else if (response.data && Array.isArray(response.data)) {
        featuredProducts = response.data
      } else if (Array.isArray(response)) {
        featuredProducts = response
      } else {
        console.warn('Unexpected featured products response structure:', response)
        // If backend returns empty or unexpected structure, use mock data
        featuredProducts = [...mockFeaturedProducts]
      }
      
      // Ensure we have featured products
      if (!featuredProducts || featuredProducts.length === 0) {
        console.warn('No featured products from backend, using mock data')
        featuredProducts = [...mockFeaturedProducts]
      }
      
      dispatch({ type: 'SET_FEATURED_PRODUCTS', payload: featuredProducts })
      return featuredProducts
    } catch (error) {
      console.warn('Failed to load featured products from backend, using mock data:', error.message)
      dispatch({ type: 'USE_MOCK_DATA', payload: { featuredProducts: mockFeaturedProducts } })
      return mockFeaturedProducts
    }
  }, [])

  const getProductById = useCallback(async (id) => {
    dispatch({ type: 'SET_LOADING', payload: true })
    
    try {
      const response = await productService.getById(id)
      
      console.log('🔍 Backend product detail response:', response)
      
      // Handle different response structures
      let product = null
      if (response.product) {
        product = response.product
      } else if (response.data) {
        product = response.data
      } else {
        product = response
      }
      
      if (!product) {
        throw new Error(`Product with ID ${id} not found`)
      }
      
      dispatch({ type: 'SET_PRODUCT_DETAIL', payload: product })
      return product
    } catch (error) {
      console.error(`Failed to load product ${id}:`, error.message)
      
      // Return mock product if backend fails
      const mockProduct = mockProducts.find(p => p._id === id || p._id === id.toString())
      if (mockProduct) {
        console.warn('Returning mock product data')
        dispatch({ type: 'SET_PRODUCT_DETAIL', payload: mockProduct })
        return mockProduct
      }
      
      dispatch({ type: 'SET_ERROR', payload: `Product with ID ${id} not found` })
      throw error
    }
  }, [])

  const searchProducts = useCallback(async (query) => {
    if (!query || query.trim() === '') {
      return loadProducts()
    }
    
    dispatch({ type: 'SET_LOADING', payload: true })
    
    try {
      const response = await productService.search(query)
      
      // Handle different response structures
      let products = []
      if (response.products && Array.isArray(response.products)) {
        products = response.products
      } else if (response.data && Array.isArray(response.data)) {
        products = response.data
      } else if (Array.isArray(response)) {
        products = response
      } else {
        products = []
      }
      
      dispatch({ type: 'SET_PRODUCTS', payload: products })
      return products
    } catch (error) {
      console.error('Failed to search products:', error.message)
      // Fallback to filtering mock data
      const filtered = mockProducts.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase())
      )
      dispatch({ type: 'USE_MOCK_DATA', payload: { products: filtered } })
      return filtered
    }
  }, [loadProducts])

  // Get products by category - handled in loadProducts with frontend filtering
  const getProductsByCategory = useCallback(async (category) => {
    return loadProducts({ category })
  }, [loadProducts])

  const updateFilters = useCallback((filters) => {
    dispatch({ type: 'SET_FILTERS', payload: filters })
  }, [])

  const clearFilters = useCallback(() => {
    dispatch({ type: 'CLEAR_FILTERS' })
  }, [])

  const updateSort = useCallback((sort) => {
    dispatch({ type: 'SET_SORT', payload: sort })
  }, [])

  const clearError = useCallback(() => {
    dispatch({ type: 'SET_ERROR', payload: null })
  }, [])

  const clearProductDetail = useCallback(() => {
    dispatch({ type: 'CLEAR_PRODUCT_DETAIL' })
  }, [])

  // Utility function to get categories from products
  const getCategories = useCallback(() => {
    const products = state.products.length > 0 ? state.products : mockProducts
    const categories = [...new Set(products.map(product => product.category).filter(Boolean))]
    return categories.map(category => ({
      value: category.toLowerCase(),
      label: category.charAt(0).toUpperCase() + category.slice(1)
    }))
  }, [state.products])

  // Get unique brands from products (if available)
  const getBrands = useCallback(() => {
    const products = state.products.length > 0 ? state.products : mockProducts
    const brands = [...new Set(products.map(product => product.brand).filter(Boolean))]
    return brands.map(brand => ({
      value: brand.toLowerCase(),
      label: brand
    }))
  }, [state.products])

  const value = {
    // State
    products: state.products,
    featuredProducts: state.featuredProducts,
    productDetail: state.productDetail,
    loading: state.loading,
    error: state.error,
    filters: state.filters,
    sort: state.sort,
    usingMockData: state.usingMockData,
    
    // Actions
    loadProducts,
    loadFeaturedProducts,
    getProductById,
    searchProducts,
    getProductsByCategory,
    updateFilters,
    clearFilters,
    updateSort,
    clearError,
    clearProductDetail,
    
    // Utilities
    getCategories,
    getBrands
  }

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  )
}