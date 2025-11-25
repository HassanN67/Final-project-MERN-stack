import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '../../test/utils/test-utils'
import ProductCard from './ProductCard'

// Mock hooks
vi.mock('../../hooks/useAuth', () => ({
  useAuth: () => ({
    isAuthenticated: true
  })
}))

vi.mock('../../hooks/useCart', () => ({
  useCart: () => ({
    addToCart: vi.fn()
  })
}))

const mockProduct = {
  _id: '1',
  name: 'Test Product',
  description: 'Test product description',
  price: 99.99,
  image: '/test-image.jpg',
  inStock: true,
  rating: 4.5,
  isNew: true,
  discount: 10,
  originalPrice: 110.99
}

describe('ProductCard', () => {
  it('renders product information correctly', () => {
    render(<ProductCard product={mockProduct} />)
    
    expect(screen.getByText('Test Product')).toBeInTheDocument()
    expect(screen.getByText('Test product description')).toBeInTheDocument()
    expect(screen.getByText('$99.99')).toBeInTheDocument()
    expect(screen.getByText('$110.99')).toBeInTheDocument()
    expect(screen.getByText('New')).toBeInTheDocument()
    expect(screen.getByText('10% OFF')).toBeInTheDocument()
  })

  it('calls addToCart when button is clicked', () => {
    const { useCart } = require('../../hooks/useCart')
    const mockAddToCart = vi.fn()
    useCart.mockReturnValue({ addToCart: mockAddToCart })
    
    render(<ProductCard product={mockProduct} />)
    
    const addToCartButton = screen.getByText('Add to Cart')
    fireEvent.click(addToCartButton)
    
    expect(mockAddToCart).toHaveBeenCalledWith('1', 1)
  })

  it('disables button when product is out of stock', () => {
    const outOfStockProduct = { ...mockProduct, inStock: false }
    render(<ProductCard product={outOfStockProduct} />)
    
    const addToCartButton = screen.getByText('Out of Stock')
    expect(addToCartButton).toBeDisabled()
  })
})