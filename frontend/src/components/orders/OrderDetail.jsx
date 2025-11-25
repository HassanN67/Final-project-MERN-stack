import React from 'react'
import { 
  Calendar, 
  Package, 
  Truck, 
  CheckCircle, 
  XCircle, 
  Clock,
  MapPin,
  CreditCard
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { orderService } from '../../services/orderService'
import { formatCurrency, generateAvatar } from '../../utils/helpers'
import { formatOrderId, formatDate, formatAddress, formatDateTime } from '../../utils/formatters'
import { ORDER_STATUS, ORDER_STATUS_LABELS } from '../../utils/constants'

const OrderDetail = ({ order }) => {
  const navigate = useNavigate()

  const getStatusIcon = (status) => {
    switch (status) {
      case ORDER_STATUS.PENDING:
        return <Clock className="h-6 w-6 text-yellow-500" />
      case ORDER_STATUS.PROCESSING:
        return <Package className="h-6 w-6 text-blue-500" />
      case ORDER_STATUS.SHIPPED:
        return <Truck className="h-6 w-6 text-purple-500" />
      case ORDER_STATUS.DELIVERED:
        return <CheckCircle className="h-6 w-6 text-green-500" />
      case ORDER_STATUS.CANCELLED:
        return <XCircle className="h-6 w-6 text-red-500" />
      default:
        return <Package className="h-6 w-6 text-gray-500" />
    }
  }

  const getStatusSteps = (currentStatus) => {
    const steps = [
      { status: ORDER_STATUS.PENDING, label: 'Order Placed' },
      { status: ORDER_STATUS.PROCESSING, label: 'Processing' },
      { status: ORDER_STATUS.SHIPPED, label: 'Shipped' },
      { status: ORDER_STATUS.DELIVERED, label: 'Delivered' }
    ]

    const currentIndex = steps.findIndex(step => step.status === currentStatus)
    
    return steps.map((step, index) => ({
      ...step,
      completed: index <= currentIndex,
      current: index === currentIndex
    }))
  }

  const handleCancelOrder = async () => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      try {
        await orderService.cancelOrder(order._id)
        navigate('/orders')
      } catch (error) {
        console.error('Failed to cancel order:', error)
      }
    }
  }

  const orderNumber = formatOrderId(order._id)
  const orderDate = formatDateTime(order.createdAt)
  const updatedDate = order.updatedAt && order.updatedAt !== order.createdAt ? formatDateTime(order.updatedAt) : null
  const statusSteps = getStatusSteps(order.status)
  const formattedSubtotal = formatCurrency(order.subtotal || order.total)
  const formattedShipping = formatCurrency(order.shippingCost || 0)
  const formattedTax = formatCurrency(order.tax || 0)
  const formattedTotal = formatCurrency(order.total)

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Order Header */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              {orderNumber}
            </h1>
            <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center space-x-1">
                <Calendar className="h-4 w-4" />
                <span>Placed on {orderDate}</span>
              </div>
              {updatedDate && (
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>Updated on {updatedDate}</span>
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 md:mt-0 flex items-center space-x-4">
            {order.status === ORDER_STATUS.PENDING && (
              <button
                onClick={handleCancelOrder}
                className="px-4 py-2 border border-red-300 text-red-700 rounded-lg hover:bg-red-50 dark:border-red-700 dark:text-red-400 dark:hover:bg-red-900/20 transition-colors"
              >
                Cancel Order
              </button>
            )}
            <div className="flex items-center space-x-2">
              {getStatusIcon(order.status)}
              <span className={`text-lg font-semibold capitalize ${
                order.status === ORDER_STATUS.CANCELLED ? 'text-red-600' : 'text-gray-900 dark:text-white'
              }`}>
                {ORDER_STATUS_LABELS[order.status]}
              </span>
            </div>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="mt-6">
          <div className="flex items-center justify-between">
            {statusSteps.map((step, index) => (
              <div key={step.status} className="flex flex-col items-center flex-1">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                  step.completed
                    ? 'bg-primary-600 border-primary-600 text-white'
                    : step.current
                    ? 'border-primary-600 text-primary-600'
                    : 'border-gray-300 text-gray-400 dark:border-gray-600'
                }`}>
                  {index + 1}
                </div>
                <span className={`text-xs mt-2 text-center ${
                  step.completed || step.current
                    ? 'text-primary-600 font-medium'
                    : 'text-gray-500'
                }`}>
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Order Items */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Order Items ({order.items.length})
            </h2>
            <div className="space-y-4">
              {order.items.map((item, index) => (
                <div key={index} className="flex items-center space-x-4 py-4 border-b border-gray-200 dark:border-gray-700 last:border-0">
                  <img
                    src={item.product.image || generateAvatar(item.product.name, 64)}
                    alt={item.product.name}
                    className="w-16 h-16 object-cover rounded-lg"
                    onError={(e) => {
                      e.target.src = generateAvatar(item.product.name, 64)
                    }}
                  />
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 dark:text-white">
                      {item.product.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Quantity: {item.quantity}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {formatCurrency(item.product.price * item.quantity)}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {formatCurrency(item.product.price)} each
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="space-y-6">
          {/* Shipping Address */}
          {order.shippingAddress && (
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center space-x-2">
                <MapPin className="h-5 w-5" />
                <span>Shipping Address</span>
              </h3>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                <p>{formatAddress(order.shippingAddress)}</p>
                {order.shippingAddress.phone && (
                  <p className="mt-2">Phone: {order.shippingAddress.phone}</p>
                )}
              </div>
            </div>
          )}

          {/* Payment Information */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center space-x-2">
              <CreditCard className="h-5 w-5" />
              <span>Payment Information</span>
            </h3>
            <div className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>{formattedSubtotal}</span>
              </div>
              {order.shippingCost > 0 && (
                <div className="flex justify-between">
                  <span>Shipping:</span>
                  <span>{formattedShipping}</span>
                </div>
              )}
              {order.tax > 0 && (
                <div className="flex justify-between">
                  <span>Tax:</span>
                  <span>{formattedTax}</span>
                </div>
              )}
              <div className="flex justify-between font-semibold text-gray-900 dark:text-white border-t border-gray-200 dark:border-gray-600 pt-2">
                <span>Total:</span>
                <span>{formattedTotal}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderDetail