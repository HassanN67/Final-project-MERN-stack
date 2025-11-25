// src/pages/Products.jsx
import React, { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductList from '../components/products/ProductList'
import SearchBar from '../components/common/SearchBar'
// import FilterSidebar from '../components/products/FilterSidebar' // Temporarily commented out
import { useProducts } from '../context/ProductContext'

const Products = () => {
  const [searchParams] = useSearchParams()
  const { products, loading, error, loadProducts, clearError } = useProducts()
  const searchQuery = searchParams.get('search')
  const category = searchParams.get('category')

  useEffect(() => {
    console.log('🔄 Loading products with search:', searchQuery, 'category:', category)
    
    const filters = {}
    if (searchQuery) filters.search = searchQuery
    if (category) filters.category = category
    
    loadProducts(filters)
  }, [searchQuery, category, loadProducts])

  useEffect(() => {
    if (error) {
      console.error('Products page error:', error)
    }
  }, [error])

  const handleRetry = () => {
    clearError()
    const filters = {}
    if (searchQuery) filters.search = searchQuery
    if (category) filters.category = category
    loadProducts(filters)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Our Products
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Discover our amazing collection of products
                {searchQuery && ` - Search: "${searchQuery}"`}
                {category && ` - Category: ${category}`}
              </p>
            </div>
            <div className="mt-4 md:mt-0 md:w-80">
              <SearchBar />
            </div>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3 flex-1">
                <p className="text-sm text-red-700 dark:text-red-300">
                  {error}
                </p>
              </div>
              <button
                onClick={handleRetry}
                className="ml-4 bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 transition-colors"
              >
                Retry
              </button>
            </div>
          </div>
        )}

        {/* Main Content - Temporarily without filters */}
        <div className="flex flex-col">
          {/* Products Grid */}
          <div className="flex-1">
            <ProductList 
              products={products} 
              loading={loading}
              title={null}
            />
          </div>
        </div>

        {/* Temporarily commented out filter sidebar */}
        {/*
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-64 flex-shrink-0">
            <FilterSidebar />
          </div>
          <div className="flex-1">
            <ProductList 
              products={products} 
              loading={loading}
              title={null}
            />
          </div>
        </div>
        */}
      </div>
    </div>
  )
}

export default Products