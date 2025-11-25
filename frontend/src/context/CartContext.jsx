// src/context/CartContext.jsx
import React, { createContext, useContext, useReducer, useCallback, useEffect } from 'react'
import { cartService } from '../services/cartService'
import { authService } from '../services/authService'
import toast from 'react-hot-toast'

// Create and export the context
export const CartContext = createContext()

// Custom hook for using cart context
export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'SET_CART_ITEMS':
      return { ...state, items: action.payload, loading: false, error: null }
    case 'ADD_TO_CART':
      const existingItem = state.items.find(item => 
        item.product?._id === action.payload.product?._id || 
        item._id === action.payload._id
      )
      
      if (existingItem) {
        return {
          ...state,
          items: state.items.map(item =>
            (item.product?._id === action.payload.product?._id || item._id === action.payload._id)
              ? { ...item, quantity: item.quantity + (action.payload.quantity || 1) }
              : item
          )
        }
      } else {
        return {
          ...state,
          items: [...state.items, { ...action.payload, quantity: action.payload.quantity || 1 }]
        }
      }

    case 'REMOVE_FROM_CART':
      return {
        ...state,
        items: state.items.filter(item => 
          (item.product?._id !== action.payload && item._id !== action.payload)
        )
      }

    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map(item =>
          (item.product?._id === action.payload.id || item._id === action.payload.id)
            ? { ...item, quantity: action.payload.quantity }
            : item
        ).filter(item => item.quantity > 0)
      }

    case 'CLEAR_CART':
      return {
        ...state,
        items: []
      }

    case 'SET_LOADING':
      return { ...state, loading: action.payload }

    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false }

    case 'TOGGLE_CART':
      return { ...state, isCartOpen: !state.isCartOpen }

    case 'OPEN_CART':
      return { ...state, isCartOpen: true }

    case 'CLOSE_CART':
      return { ...state, isCartOpen: false }

    default:
      return state
  }
}

const initialState = {
  items: [],
  loading: false,
  error: null,
  isCartOpen: false
}

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState)

  // Load cart on component mount
  useEffect(() => {
    const loadCart = async () => {
      try {
        dispatch({ type: 'SET_LOADING', payload: true })
        const response = await cartService.get()
        const items = response.data || response.items || []
        dispatch({ type: 'SET_CART_ITEMS', payload: items })
      } catch (error) {
        console.error('Failed to load cart:', error)
        dispatch({ type: 'SET_ERROR', payload: error.message })
      }
    }

    loadCart()
  }, [])

  // Sync guest cart when user authenticates
  useEffect(() => {
    const syncCartOnAuthChange = async () => {
      if (authService.isAuthenticated()) {
        try {
          await cartService.syncGuestCart()
          // Reload cart after sync
          const response = await cartService.get()
          const items = response.data || response.items || []
          dispatch({ type: 'SET_CART_ITEMS', payload: items })
        } catch (error) {
          console.error('Failed to sync guest cart:', error)
        }
      }
    }

    syncCartOnAuthChange()
  }, [authService.isAuthenticated()])

  const addToCart = useCallback(async (product, quantity = 1) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      
      console.log('➕ Adding to cart:', product.name, quantity)
      
      // Prepare cart item
      const cartItem = {
        productId: product._id,
        product: product,
        quantity: quantity,
        price: product.price
      }

      // Call service
      await cartService.addItem(product._id, quantity)
      
      // Update local state
      dispatch({ type: 'ADD_TO_CART', payload: cartItem })
      
      // Show success toast
      toast.success(`Added ${product.name} to cart!`, {
        icon: '🛒',
        style: {
          borderRadius: '10px',
          background: '#363636',
          color: '#fff',
        },
      })
      
      // Open cart sidebar
      dispatch({ type: 'OPEN_CART' })
      
    } catch (error) {
      console.error('❌ Failed to add item to cart:', error)
      dispatch({ type: 'SET_ERROR', payload: error.message })
      
      toast.error('Failed to add item to cart', {
        style: {
          borderRadius: '10px',
          background: '#EF4444',
          color: '#fff',
        },
      })
      throw error
    }
  }, [])

  const removeFromCart = useCallback(async (productId) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      
      console.log('🗑 Removing from cart:', productId)
      await cartService.removeItem(productId)
      
      dispatch({ type: 'REMOVE_FROM_CART', payload: productId })
      
      toast.success('Item removed from cart', {
        icon: '✅',
        style: {
          borderRadius: '10px',
          background: '#363636',
          color: '#fff',
        },
      })
      
    } catch (error) {
      console.error('❌ Failed to remove item from cart:', error)
      dispatch({ type: 'SET_ERROR', payload: error.message })
      throw error
    }
  }, [])

  const updateQuantity = useCallback(async (productId, quantity) => {
    try {
      if (quantity <= 0) {
        await removeFromCart(productId)
        return
      }

      dispatch({ type: 'SET_LOADING', payload: true })
      
      console.log('📦 Updating quantity:', productId, quantity)
      await cartService.updateItem(productId, quantity)
      
      dispatch({ type: 'UPDATE_QUANTITY', payload: { id: productId, quantity } })
      
    } catch (error) {
      console.error('❌ Failed to update quantity:', error)
      dispatch({ type: 'SET_ERROR', payload: error.message })
      throw error
    }
  }, [removeFromCart])

  const clearCart = useCallback(async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      
      console.log('🧹 Clearing cart...')
      await cartService.clear()
      
      dispatch({ type: 'CLEAR_CART' })
      
      toast.success('Cart cleared successfully', {
        icon: '🛒',
        style: {
          borderRadius: '10px',
          background: '#363636',
          color: '#fff',
        },
      })
      
    } catch (error) {
      console.error('❌ Failed to clear cart:', error)
      dispatch({ type: 'SET_ERROR', payload: error.message })
      throw error
    }
  }, [])

  const toggleCart = useCallback(() => {
    dispatch({ type: 'TOGGLE_CART' })
  }, [])

  const openCart = useCallback(() => {
    dispatch({ type: 'OPEN_CART' })
  }, [])

  const closeCart = useCallback(() => {
    dispatch({ type: 'CLOSE_CART' })
  }, [])

  const refreshCart = useCallback(async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      const response = await cartService.get()
      const items = response.data || response.items || []
      dispatch({ type: 'SET_CART_ITEMS', payload: items })
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message })
    }
  }, [])

  const clearError = useCallback(() => {
    dispatch({ type: 'SET_ERROR', payload: null })
  }, [])

  // Calculate total items in cart
  const getCartTotalItems = useCallback(() => {
    return state.items.reduce((total, item) => total + (item.quantity || 1), 0)
  }, [state.items])

  // Calculate total price
  const getCartTotalPrice = useCallback(() => {
    return state.items.reduce((total, item) => {
      const price = item.product?.price || item.price || 0
      return total + (price * (item.quantity || 1))
    }, 0)
  }, [state.items])

  // Check if product is in cart
  const isInCart = useCallback((productId) => {
    return state.items.some(item => 
      item.product?._id === productId || 
      item._id === productId
    )
  }, [state.items])

  // Get quantity of specific product in cart
  const getProductQuantity = useCallback((productId) => {
    const item = state.items.find(item => 
      item.product?._id === productId || 
      item._id === productId
    )
    return item ? (item.quantity || 1) : 0
  }, [state.items])

  const value = {
    // State
    items: state.items,
    isCartOpen: state.isCartOpen,
    loading: state.loading,
    error: state.error,
    
    // Actions
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    toggleCart,
    openCart,
    closeCart,
    refreshCart,
    clearError,
    
    // Getters
    getCartTotalItems,
    getCartTotalPrice,
    isInCart,
    getProductQuantity
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}