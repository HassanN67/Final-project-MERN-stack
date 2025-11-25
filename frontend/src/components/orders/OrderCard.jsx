import React from 'react'
import { Link } from 'react-router-dom'
import { Calendar, Package, Truck, CheckCircle, XCircle, Clock } from 'lucide-react'
import { formatCurrency, getOrderStatusLabel, getOrderStatusColor, generateAvatar } from '../../utils/helpers'
import { formatOrderId, formatDate, formatAddress } from '../../utils/formatters'
import { ORDER_STATUS } from '../../utils/constants'

const OrderCard = ({ order }) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case ORDER_STATUS.PENDING:
        return <Clock className="h-5 w-5 text-yellow-500" />
      case ORDER_STATUS.PROCESSING:
        return <Package className="h-5 w-5 text-blue-500" />
      case ORDER_STATUS.SHIPPED:
        return <Truck className="h-5 w-5 text-purple-500" />
      case ORDER_STATUS.DELIVERED:
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case ORDER_STATUS.CANCELLED:
        return <XCircle className="h-5 w-5 text-red-500" />
      default:
        return <Package className="h-5 w-5 text-gray-500" />
    }
  }

  const orderNumber = formatOrderId(order._id)
  const statusLabel = getOrderStatusLabel(order.status)
  const statusColors = getOrderStatusColor(order.status)
  const orderDate = formatDate(order.createdAt)
  const formattedTotal = formatCurrency(order.total)
  const itemsCount = order.items.reduce((total, item) => total + item.quantity, 0)

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            {orderNumber}
          </h3>
          <div className="flex items-center space-x-4 mt-1 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center space-x-1">
              <Calendar className="h-4 w-4" />
              <span>{orderDate}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Package className="h-4 w-4" />
              <span>{itemsCount} {itemsCount === 1 ? 'item' : 'items'}</span>
            </div>
          </div>
        </div>

        <div className="text-right">
          <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
            {formattedTotal}
          </p>
          <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium mt-1 ${statusColors.bg} ${statusColors.text}`}>
            {getStatusIcon(order.status)}
            <span className="capitalize">{statusLabel}</span>
          </div>
        </div>
      </div>

      {/* Order Items Preview */}
      <div className="mb-4">
        <div className="flex space-x-2">
          {order.items.slice(0, 3).map((item, index) => (
            <img
              key={index}
              src={item.product.image || generateAvatar(item.product.name, 48)}
              alt={item.product.name}
              className="w-12 h-12 object-cover rounded border border-gray-200 dark:border-gray-600"
              onError={(e) => {
                e.target.src = generateAvatar(item.product.name, 48)
              }}
            />
          ))}
          {order.items.length > 3 && (
            <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded border border-gray-200 dark:border-gray-600 flex items-center justify-center text-xs text-gray-500">
              +{order.items.length - 3}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="text-sm text-gray-600 dark:text-gray-400">
          {order.shippingAddress && (
            <p>
              Shipped to: {formatAddress(order.shippingAddress)}
            </p>
          )}
        </div>

        <Link
          to={`/orders/${order._id}`}
          className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium text-sm"
        >
          View Details →
        </Link>
      </div>
    </div>
  )
}

export default OrderCard