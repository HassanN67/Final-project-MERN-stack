import React from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'

const EmptyCart = () => {
  return (
    <div className="text-center py-12">
      <ShoppingCart className="h-24 w-24 text-gray-300 dark:text-gray-600 mx-auto mb-6" />
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        Your cart is empty
      </h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">
        Looks like you haven't added any items to your cart yet.
      </p>
      <Link
        to="/products"
        className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
      >
        Start Shopping
      </Link>
    </div>
  )
}

export default EmptyCart