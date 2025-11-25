import { describe, it, expect } from 'vitest'
import { 
  formatCurrency, 
  formatDate, 
  truncateText, 
  generateId, 
  calculateDiscount,
  isEmpty,
  deepClone
} from './helpers'

describe('Helpers', () => {
  describe('formatCurrency', () => {
    it('formats currency correctly', () => {
      expect(formatCurrency(1234.56)).toBe('$1,234.56')
      expect(formatCurrency(0)).toBe('$0.00')
      expect(formatCurrency(-100)).toBe('-$100.00')
    })

    it('handles invalid inputs', () => {
      expect(formatCurrency(null)).toBe('$0.00')
      expect(formatCurrency('invalid')).toBe('$0.00')
      expect(formatCurrency(undefined)).toBe('$0.00')
    })
  })

  describe('formatDate', () => {
    it('formats date correctly', () => {
      const date = new Date('2024-01-15')
      expect(formatDate(date)).toBe('January 15, 2024')
    })

    it('handles string dates', () => {
      expect(formatDate('2024-01-15')).toBe('January 15, 2024')
    })
  })

  describe('truncateText', () => {
    it('truncates long text', () => {
      const longText = 'This is a very long text that should be truncated'
      expect(truncateText(longText, 20)).toBe('This is a very long...')
    })

    it('returns short text unchanged', () => {
      const shortText = 'Short text'
      expect(truncateText(shortText, 20)).toBe('Short text')
    })
  })

  describe('calculateDiscount', () => {
    it('calculates discount percentage', () => {
      expect(calculateDiscount(100, 75)).toBe(25)
      expect(calculateDiscount(50, 50)).toBe(0)
      expect(calculateDiscount(200, 150)).toBe(25)
    })
  })

  describe('isEmpty', () => {
    it('checks if object is empty', () => {
      expect(isEmpty({})).toBe(true)
      expect(isEmpty({ key: 'value' })).toBe(false)
      expect(isEmpty([])).toBe(true)
      expect(isEmpty([1, 2, 3])).toBe(false)
      expect(isEmpty('')).toBe(true)
      expect(isEmpty('text')).toBe(false)
    })
  })

  describe('deepClone', () => {
    it('creates deep clone of object', () => {
      const original = { a: 1, b: { c: 2 } }
      const cloned = deepClone(original)
      
      expect(cloned).toEqual(original)
      expect(cloned).not.toBe(original)
      expect(cloned.b).not.toBe(original.b)
    })
  })
})