import React from 'react'
import { useParams, Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import OrderDetail from '../components/orders/OrderDetail'
import LoadingSpinner from '../components/common/LoadingSpinner'

const OrderDetailPage = () => {
  const { id } = useParams()
  const { user } = useAuth()
  const [order, setOrder] = React.useState(null)
  const [loading, setLoading] = React.useState(true)
  const [notFound, setNotFound] = React.useState(false)

  React.useEffect(() => {
    const loadOrder = async () => {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 800))
        
        // Mock order data - in real app, this would come from an API
        const mockOrders = {
          'order_123456': {
            _id: 'order_123456',
            user: user,
            items: [
              {
                product: {
                  _id: '1',
                  name: 'Wireless Bluetooth Headphones',
                  price: 99.99,
                  image: '/placeholder-headphones.jpg',
                  description: 'High-quality wireless headphones with noise cancellation'
                },
                quantity: 1
              },
              {
                product: {
                  _id: '2',
                  name: 'Premium Phone Case',
                  price: 19.99,
                  image: '/placeholder-case.jpg',
                  description: 'Durable phone case with premium protection'
                },
                quantity: 2
              }
            ],
            subtotal: 139.97,
            shippingCost: 0,
            tax: 13.99,
            total: 153.96,
            status: 'delivered',
            shippingAddress: {
              name: `${user?.name}`,
              street: '123 Main Street',
              city: 'New York',
              state: 'NY',
              zipCode: '10001',
              country: 'United States',
              phone: '+1 (555) 123-4567'
            },
            paymentMethod: 'credit_card',
            createdAt: '2024-01-15T10:30:00.000Z',
            updatedAt: '2024-01-18T14:20:00.000Z'
          },
          'order_123457': {
            _id: 'order_123457',
            user: user,
            items: [
              {
                product: {
                  _id: '3',
                  name: 'Adjustable Laptop Stand',
                  price: 49.99,
                  image: '/placeholder-stand.jpg',
                  description: 'Ergonomic laptop stand for better posture'
                },
                quantity: 1
              }
            ],
            subtotal: 49.99,
            shippingCost: 4.99,
            tax: 5.50,
            total: 60.48,
            status: 'processing',
            shippingAddress: {
              name: `${user?.name}`,
              street: '123 Main Street',
              city: 'New York',
              state: 'NY',
              zipCode: '10001',
              country: 'United States',
              phone: '+1 (555) 123-4567'
            },
            paymentMethod: 'paypal',
            createdAt: '2024-01-20T09:15:00.000Z',
            updatedAt: '2024-01-20T09:15:00.000Z'
          }
        }

        const orderData = mockOrders[id]
        if (orderData) {
          setOrder(orderData)
        } else {
          setNotFound(true)
        }
      } catch (error) {
        console.error('Failed to load order:', error)
        setNotFound(true)
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      loadOrder()
    }
  }, [id, user])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (notFound) {
    return <Navigate to="/orders" replace />
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Order not found
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              The order you're looking for doesn't exist.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <OrderDetail order={order} />
      </div>
    </div>
  )
}

export default OrderDetailPage