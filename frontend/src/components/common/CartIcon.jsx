import React from 'react'
import { useCart } from '../../context/CartContext'

const CartIcon = () => {
  const { toggleCart, getCartTotalItems } = useCart()

  return (
    <button
      onClick={toggleCart}
      className="relative p-2 text-gray-700 dark:text-gray-200 hover:text-primary-600 dark:hover:text-primary-400"
    >
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5.5M7 13l2.5 5.5m0 0L17 21" />
      </svg>
      {getCartTotalItems() > 0 && (
        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
          {getCartTotalItems()}
        </span>
      )}
    </button>
  )
}

export default CartIcon