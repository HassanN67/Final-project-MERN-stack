import { render } from '@testing-library/react'
import { TestWrapper } from './TestWrapper'

// Mock data for tests
export const mockProduct = {
  _id: '1',
  name: 'Test Product',
  price: 99.99,
  comparePrice: 129.99,
  description: 'Test product description',
  category: 'electronics',
  inventory: 10,
  inStock: true,
  featured: true,
  images: [{ url: '/test-image.jpg', alt: 'Test image' }],
  rating: { average: 4.5, count: 10 }
}

export const mockUser = {
  _id: '1',
  username: 'testuser',
  email: 'test@example.com',
  role: 'user',
  profile: {
    firstName: 'Test',
    lastName: 'User',
    phone: '+1234567890'
  }
}

export const mockCart = {
  items: [
    {
      _id: '1',
      product: mockProduct,
      quantity: 2
    }
  ],
  itemCount: 2,
  subtotal: 199.98,
  total: 219.98,
  discountAmount: 0
}

// Simple render with wrapper for components that need Router
export const renderWithWrapper = (ui, options = {}) => {
  return render(ui, { 
    wrapper: TestWrapper,
    ...options 
  })
}