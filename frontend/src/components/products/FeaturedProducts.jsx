import React from 'react'
import ProductList from './ProductList'
import { useProducts } from '../../hooks/useProducts'

const FeaturedProducts = () => {
  const { featuredProducts, loading } = useProducts()

  return (
    <section className="py-12">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Featured Products
      </h2>
      <ProductList 
        products={featuredProducts} 
        loading={loading}
        title={null}
      />
    </section>
  )
}

export default FeaturedProducts