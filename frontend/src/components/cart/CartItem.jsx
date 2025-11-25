import React from 'react'
import { Plus, Minus, Trash2 } from 'lucide-react'
import { useCart } from '../../hooks/useCart'
import { formatCurrency, generateAvatar } from '../../utils/helpers'

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart()

  const handleQuantityChange = async (newQuantity) => {
    await updateQuantity(item.product._id, newQuantity)
  }

  const handleRemove = async () => {
    await removeFromCart(item.product._id)
  }

  const subtotal = item.product.price * item.quantity
  const formattedPrice = formatCurrency(item.product.price)
  const formattedSubtotal = formatCurrency(subtotal)

  return (
    <div className="flex items-center space-x-4 bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
      {/* Product Image */}
      <div className="flex-shrink-0">
        <img
          src={item.product.image || generateAvatar(item.product.name, 80)}
          alt={item.product.name}
          className="w-20 h-20 object-cover rounded-lg"
          onError={(e) => {
            e.target.src = generateAvatar(item.product.name, 80)
          }}
        />
      </div>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white truncate">
          {item.product.name}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
          {item.product.category}
        </p>
        <p className="text-lg font-bold text-primary-600 dark:text-primary-400 mt-2">
          {formattedPrice}
        </p>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center space-x-3">
        <button
          onClick={() => handleQuantityChange(item.quantity - 1)}
          disabled={item.quantity <= 1}
          className="p-1 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Minus className="h-4 w-4" />
        </button>

        <span className="text-lg font-semibold text-gray-900 dark:text-white min-w-8 text-center">
          {item.quantity}
        </span>

        <button
          onClick={() => handleQuantityChange(item.quantity + 1)}
          className="p-1 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      {/* Subtotal and Remove */}
      <div className="text-right">
        <p className="text-lg font-bold text-gray-900 dark:text-white">
          {formattedSubtotal}
        </p>
        <button
          onClick={handleRemove}
          className="mt-2 text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 transition-colors"
        >
          <Trash2 className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}

export default CartItem