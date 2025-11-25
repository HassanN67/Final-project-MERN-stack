import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '../../test/utils/test-utils'
import CartItem from './CartItem'

// Mock hooks
vi.mock('../../hooks/useCart', () => ({
  useCart: () => ({
    updateQuantity: vi.fn(),
    removeFromCart: vi.fn()
  })
}))

const mockItem = {
  product: {
    _id: '1',
    name: 'Test Product',
    price: 99.99,
    image: '/test-image.jpg',
    category: 'Electronics'
  },
  quantity: 2
}

describe('CartItem', () => {
  it('renders product information correctly', () => {
    render(<CartItem item={mockItem} />)
    
    expect(screen.getByText('Test Product')).toBeInTheDocument()
    expect(screen.getByText('Electronics')).toBeInTheDocument()
    expect(screen.getByText('$99.99')).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument()
    expect(screen.getByText('$199.98')).toBeInTheDocument()
  })

  it('calls updateQuantity when quantity buttons are clicked', () => {
    const { useCart } = require('../../hooks/useCart')
    const mockUpdateQuantity = vi.fn()
    useCart.mockReturnValue({ 
      updateQuantity: mockUpdateQuantity,
      removeFromCart: vi.fn()
    })
    
    render(<CartItem item={mockItem} />)
    
    const increaseButton = screen.getByText('+')
    const decreaseButton = screen.getByText('-')
    
    fireEvent.click(increaseButton)
    expect(mockUpdateQuantity).toHaveBeenCalledWith('1', 3)
    
    fireEvent.click(decreaseButton)
    expect(mockUpdateQuantity).toHaveBeenCalledWith('1', 1)
  })

  it('calls removeFromCart when trash button is clicked', () => {
    const { useCart } = require('../../hooks/useCart')
    const mockRemoveFromCart = vi.fn()
    useCart.mockReturnValue({ 
      updateQuantity: vi.fn(),
      removeFromCart: mockRemoveFromCart
    })
    
    render(<CartItem item={mockItem} />)
    
    const removeButton = screen.getByRole('button', { name: /trash/i })
    fireEvent.click(removeButton)
    
    expect(mockRemoveFromCart).toHaveBeenCalledWith('1')
  })
})