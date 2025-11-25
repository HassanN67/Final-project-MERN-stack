import { describe, it, expect, beforeEach, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useLocalStorage } from './useLocalStorage'

describe('useLocalStorage', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
  })

  it('returns initial value when no value in localStorage', () => {
    const { result } = renderHook(() => useLocalStorage('testKey', 'initialValue'))
    
    expect(result.current[0]).toBe('initialValue')
  })

  it('returns value from localStorage when available', () => {
    localStorage.setItem('testKey', JSON.stringify('storedValue'))
    
    const { result } = renderHook(() => useLocalStorage('testKey', 'initialValue'))
    
    expect(result.current[0]).toBe('storedValue')
  })

  it('updates value and localStorage when setValue is called', () => {
    const { result } = renderHook(() => useLocalStorage('testKey', 'initialValue'))
    
    act(() => {
      result.current[1]('newValue')
    })
    
    expect(result.current[0]).toBe('newValue')
    expect(localStorage.getItem('testKey')).toBe(JSON.stringify('newValue'))
  })
})