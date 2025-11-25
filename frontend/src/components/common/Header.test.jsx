import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '../../test/utils/test-utils'
import Header from './Header'

// Mock the hooks
vi.mock('../../hooks/useAuth', () => ({
  useAuth: () => ({
    user: { name: 'Test User', role: 'customer' },
    logout: vi.fn(),
    isAuthenticated: true,
    isAdmin: false
  })
}))

vi.mock('../../hooks/useCart', () => ({
  useCart: () => ({
    getCartItemsCount: () => 3
  })
}))

vi.mock('../../hooks/useTheme', () => ({
  useTheme: () => ({
    theme: 'light',
    toggleTheme: vi.fn()
  })
}))

describe('Header', () => {
  it('renders logo and navigation links', () => {
    render(<Header />)
    
    expect(screen.getByText('ShopEasy')).toBeInTheDocument()
    expect(screen.getByText('Products')).toBeInTheDocument()
    expect(screen.getByText('Test User')).toBeInTheDocument()
  })

  it('displays cart item count', () => {
    render(<Header />)
    
    const cartCount = screen.getByText('3')
    expect(cartCount).toBeInTheDocument()
  })

  it('toggles mobile menu', async () => {
    render(<Header />)
    
    const menuButton = screen.getByRole('button', { name: /menu/i })
    fireEvent.click(menuButton)
    
    await waitFor(() => {
      expect(screen.getByText('Profile')).toBeInTheDocument()
      expect(screen.getByText('Orders')).toBeInTheDocument()
    })
  })
})