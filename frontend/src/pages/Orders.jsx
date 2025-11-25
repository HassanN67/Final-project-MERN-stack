import React from 'react'
import { useAuth } from '../hooks/useAuth'
import OrderList from '../components/orders/OrderList'
import LoadingSpinner from '../components/common/LoadingSpinner'

const Orders = () => {
  const { user } = useAuth()
  const [orders, setOrders] = React.useState([])
  const [loading, setLoading] = React.useState(true)

  // Mock data for demonstration
  React.useEffect(() => {
    const loadOrders = async () => {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // Mock orders data
        const mockOrders = [
          {
            _id: 'order_123456',
            user: user,
            items: [
              {
                product: {
                  _id: '1',
                  name: 'Wireless Headphones',
                  price: 99.99,
                  image: '/placeholder-headphones.jpg'
                },
                quantity: 1
              },
              {
                product: {
                  _id: '2', 
                  name: 'Phone Case',
                  price: 19.99,
                  image: '/placeholder-case.jpg'
                },
                quantity: 2
              }
            ],
            total: 139.97,
            status: 'delivered',
            shippingAddress: {
              name: `${user?.name}`,
              street: '123 Main St',
              city: 'New York',
              state: 'NY',
              zipCode: '10001',
              country: 'United States'
            },
            createdAt: '2024-01-15T10:30:00.000Z',
            updatedAt: '2024-01-18T14:20:00.000Z'
          },
          {
            _id: 'order_123457',
            user: user,
            items: [
              {
                product: {
                  _id: '3',
                  name: 'Laptop Stand',
                  price: 49.99,
                  image: '/placeholder-stand.jpg'
                },
                quantity: 1
              }
            ],
            total: 49.99,
            status: 'processing',
            shippingAddress: {
              name: `${user?.name}`,
              street: '123 Main St',
              city: 'New York',
              state: 'NY',
              zipCode: '10001',
              country: 'United States'
            },
            createdAt: '2024-01-20T09:15:00.000Z',
            updatedAt: '2024-01-20T09:15:00.000Z'
          }
        ]
        
        setOrders(mockOrders)
      } catch (error) {
        console.error('Failed to load orders:', error)
      } finally {
        setLoading(false)
      }
    }

    loadOrders()
  }, [user])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            My Orders
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            View and manage your order history
          </p>
        </div>

        <OrderList orders={orders} loading={loading} />
      </div>
    </div>
  )
}

export default Orders