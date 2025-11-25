import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import { useAuth } from '../../hooks/useAuth'
import { formatCurrency } from '../../utils/helpers'
import { isEmpty } from '../../utils/helpers'

const CartSummary = () => {
  const { items, getCartTotal } = useCart()
  const { isAuthenticated } = useAuth()

  const subtotal = getCartTotal()
  const shipping = subtotal > 50 ? 0 : 9.99
  const tax = subtotal * 0.1 // 10% tax
  const total = subtotal + shipping + tax

  const formattedSubtotal = formatCurrency(subtotal)
  const formattedShipping = formatCurrency(shipping)
  const formattedTax = formatCurrency(tax)
  const formattedTotal = formatCurrency(total)

  if (isEmpty(items)) {
    return null
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Order Summary
      </h3>

      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
          <span className="text-gray-900 dark:text-white">{formattedSubtotal}</span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Shipping</span>
          <span className="text-gray-900 dark:text-white">
            {shipping === 0 ? 'Free' : formattedShipping}
          </span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Tax</span>
          <span className="text-gray-900 dark:text-white">{formattedTax}</span>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-600 pt-3">
          <div className="flex justify-between text-lg font-semibold">
            <span className="text-gray-900 dark:text-white">Total</span>
            <span className="text-primary-600 dark:text-primary-400">
              {formattedTotal}
            </span>
          </div>
        </div>
      </div>

      {shipping > 0 && (
        <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
          <p className="text-sm text-green-800 dark:text-green-400">
            Add {formatCurrency(50 - subtotal)} more for free shipping!
          </p>
        </div>
      )}

      <div className="mt-6 space-y-3">
        {isAuthenticated ? (
          <Link
            to="/checkout"
            className="w-full bg-primary-600 text-white py-3 px-4 rounded-lg hover:bg-primary-700 transition-colors font-semibold text-center block"
          >
            Proceed to Checkout
          </Link>
        ) : (
          <Link
            to="/login"
            className="w-full bg-primary-600 text-white py-3 px-4 rounded-lg hover:bg-primary-700 transition-colors font-semibold text-center block"
          >
            Login to Checkout
          </Link>
        )}

        <Link
          to="/products"
          className="w-full border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-3 px-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-center block"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  )
}

export default CartSummary