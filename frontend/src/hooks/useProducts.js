import { useContext } from 'react'
import { ProductContext } from '../context/ProductContext' // ← Add "s" to context

export const useProducts = () => {
  const context = useContext(ProductContext)
  
  // Add debug logging to see what's happening:
  console.log('useProducts hook - context:', context)
  
  if (!context) {
    console.error('❌ ProductContext not found! Make sure ProductProvider is wrapping the app.')
    throw new Error('useProducts must be used within a ProductProvider')
  }
  
  console.log('✅ useProducts hook - context found:', context)
  return context
}