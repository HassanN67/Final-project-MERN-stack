import { describe, it, expect } from 'vitest'
import { render, screen } from '../../test/utils/test-utils'
import OrderCard from './OrderCard'

const mockOrder = {
  _id: 'order123456',
  total: 199.98,
  status: 'processing',
  createdAt: '2024-01-01T00:00:00.000Z',
  items: [
    {
      product: {
        _id: '1',
        name: 'Test Product 1',
        image: '/test1.jpg'
      },
      quantity: 1
    },
    {
      product: {
        _id: '2',
        name: 'Test Product 2',
        image: '/test2.jpg'
      },
      quantity: 2
    }
  ],
  shippingAddress: {
    city: 'Test City',
    state: 'TS'
  }
}

describe('OrderCard', () => {
  it('renders order information correctly', () => {
    render(<OrderCard order={mockOrder} />)
    
    expect(screen.getByText(/ORDER123456/i)).toBeInTheDocument()
    expect(screen.getByText('$199.98')).toBeInTheDocument()
    expect(screen.getByText('Processing')).toBeInTheDocument()
    expect(screen.getByText('Shipped to: Test City, TS')).toBeInTheDocument()
  })

  it('displays correct number of item previews', () => {
    render(<OrderCard order={mockOrder} />)
    
    const images = screen.getAllByRole('img')
    expect(images).toHaveLength(2) // Two product images
  })

  it('shows "+X more" when there are more than 3 items', () => {
    const orderWithManyItems = {
      ...mockOrder,
      items: [
        ...mockOrder.items,
        {
          product: { _id: '3', name: 'Product 3', image: '/test3.jpg' },
          quantity: 1
        },
        {
          product: { _id: '4', name: 'Product 4', image: '/test4.jpg' },
          quantity: 1
        }
      ]
    }
    
    render(<OrderCard order={orderWithManyItems} />)
    
    expect(screen.getByText('+1')).toBeInTheDocument() // 4 items total, showing 3 + "+1"
  })
})