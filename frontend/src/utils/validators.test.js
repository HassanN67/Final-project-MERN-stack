import { describe, it, expect } from 'vitest'
import { 
  validateEmail, 
  validatePassword, 
  validateName,
  validatePhone,
  validatePrice,
  validateStock,
  validateProductName,
  validateProductDescription,
  validateFileType,
  validateFileSize,
  validateRequired,
  validateNumberRange,
  validateUrl
} from './validators'
import { VALIDATION } from './constants'

describe('Validators', () => {
  describe('validateEmail', () => {
    it('validates correct email formats', () => {
      expect(validateEmail('test@example.com')).toEqual({ isValid: true })
      expect(validateEmail('user.name@domain.co.uk')).toEqual({ isValid: true })
      expect(validateEmail('user+tag@example.org')).toEqual({ isValid: true })
    })

    it('rejects invalid email formats', () => {
      expect(validateEmail('invalid')).toEqual({ 
        isValid: false, 
        message: 'Invalid email address' 
      })
      expect(validateEmail('@example.com')).toEqual({ 
        isValid: false, 
        message: 'Invalid email address' 
      })
      expect(validateEmail('test@')).toEqual({ 
        isValid: false, 
        message: 'Invalid email address' 
      })
    })

    it('rejects empty email', () => {
      expect(validateEmail('')).toEqual({ 
        isValid: false, 
        message: 'Email is required' 
      })
      expect(validateEmail(null)).toEqual({ 
        isValid: false, 
        message: 'Email is required' 
      })
    })

    it('rejects emails that are too long', () => {
      const longEmail = 'a'.repeat(256) + '@example.com'
      expect(validateEmail(longEmail)).toEqual({ 
        isValid: false, 
        message: `Email must be less than ${VALIDATION.EMAIL.MAX_LENGTH} characters` 
      })
    })
  })

  describe('validatePassword', () => {
    it('validates correct password', () => {
      expect(validatePassword('Valid123!')).toEqual({ isValid: true })
      expect(validatePassword('StrongP@ss1')).toEqual({ isValid: true })
    })

    it('rejects passwords that are too short', () => {
      expect(validatePassword('short')).toEqual({ 
        isValid: false, 
        message: `Password must be at least ${VALIDATION.PASSWORD.MIN_LENGTH} characters` 
      })
    })

    it('rejects passwords that are too long', () => {
      const longPassword = 'a'.repeat(129)
      expect(validatePassword(longPassword)).toEqual({ 
        isValid: false, 
        message: `Password must be less than ${VALIDATION.PASSWORD.MAX_LENGTH} characters` 
      })
    })

    it('rejects empty password', () => {
      expect(validatePassword('')).toEqual({ 
        isValid: false, 
        message: 'Password is required' 
      })
    })

    it('enforces password complexity', () => {
      expect(validatePassword('nouppercase1!')).toEqual({
        isValid: false,
        message: 'Password must include uppercase, lowercase, number, and special character'
      })
      expect(validatePassword('NOLOWERCASE1!')).toEqual({
        isValid: false,
        message: 'Password must include uppercase, lowercase, number, and special character'
      })
      expect(validatePassword('NoNumbers!')).toEqual({
        isValid: false,
        message: 'Password must include uppercase, lowercase, number, and special character'
      })
      expect(validatePassword('NoSpecial123')).toEqual({
        isValid: false,
        message: 'Password must include uppercase, lowercase, number, and special character'
      })
    })
  })

  describe('validateName', () => {
    it('validates correct names', () => {
      expect(validateName('John')).toEqual({ isValid: true })
      expect(validateName('John Doe')).toEqual({ isValid: true })
      expect(validateName("O'Neil")).toEqual({ isValid: true })
      expect(validateName('Jean-Luc')).toEqual({ isValid: true })
    })

    it('rejects names that are too short', () => {
      expect(validateName('A')).toEqual({ 
        isValid: false, 
        message: `Name must be at least ${VALIDATION.NAME.MIN_LENGTH} characters` 
      })
    })

    it('rejects names that are too long', () => {
      const longName = 'A'.repeat(51)
      expect(validateName(longName)).toEqual({ 
        isValid: false, 
        message: `Name must be less than ${VALIDATION.NAME.MAX_LENGTH} characters` 
      })
    })

    it('rejects names with invalid characters', () => {
      expect(validateName('John123')).toEqual({ 
        isValid: false, 
        message: 'Name can only contain letters, spaces, hyphens, and apostrophes' 
      })
      expect(validateName('John@Doe')).toEqual({ 
        isValid: false, 
        message: 'Name can only contain letters, spaces, hyphens, and apostrophes' 
      })
    })

    it('rejects empty name', () => {
      expect(validateName('')).toEqual({ 
        isValid: false, 
        message: 'Name is required' 
      })
    })
  })

  describe('validatePhone', () => {
    it('validates correct phone numbers', () => {
      expect(validatePhone('1234567890')).toEqual({ isValid: true })
      expect(validatePhone('(123) 456-7890')).toEqual({ isValid: true })
      expect(validatePhone('123-456-7890')).toEqual({ isValid: true })
      expect(validatePhone('+1 123-456-7890')).toEqual({ isValid: true })
    })

    it('allows empty phone numbers', () => {
      expect(validatePhone('')).toEqual({ isValid: true })
      expect(validatePhone(null)).toEqual({ isValid: true })
    })

    it('rejects invalid phone numbers', () => {
      expect(validatePhone('123')).toEqual({ 
        isValid: false, 
        message: 'Invalid phone number format' 
      })
      expect(validatePhone('abc-def-ghij')).toEqual({ 
        isValid: false, 
        message: 'Invalid phone number format' 
      })
    })
  })

  describe('validatePrice', () => {
    it('validates correct prices', () => {
      expect(validatePrice(10)).toEqual({ isValid: true })
      expect(validatePrice(0)).toEqual({ isValid: true })
      expect(validatePrice(999999.99)).toEqual({ isValid: true })
    })

    it('rejects invalid price values', () => {
      expect(validatePrice(-1)).toEqual({ 
        isValid: false, 
        message: `Price must be at least ${VALIDATION.PRODUCT.PRICE.MIN}` 
      })
      expect(validatePrice(1000001)).toEqual({ 
        isValid: false, 
        message: `Price must be less than ${VALIDATION.PRODUCT.PRICE.MAX}` 
      })
      expect(validatePrice('invalid')).toEqual({ 
        isValid: false, 
        message: 'Price must be a number' 
      })
      expect(validatePrice('')).toEqual({ 
        isValid: false, 
        message: 'Price is required' 
      })
      expect(validatePrice(null)).toEqual({ 
        isValid: false, 
        message: 'Price is required' 
      })
    })
  })

  describe('validateStock', () => {
    it('validates correct stock values', () => {
      expect(validateStock(0)).toEqual({ isValid: true })
      expect(validateStock(100)).toEqual({ isValid: true })
      expect(validateStock(10000)).toEqual({ isValid: true })
    })

    it('rejects invalid stock values', () => {
      expect(validateStock(-1)).toEqual({ 
        isValid: false, 
        message: `Stock cannot be less than ${VALIDATION.PRODUCT.STOCK.MIN}` 
      })
      expect(validateStock(10001)).toEqual({ 
        isValid: false, 
        message: `Stock cannot exceed ${VALIDATION.PRODUCT.STOCK.MAX}` 
      })
      expect(validateStock(10.5)).toEqual({ 
        isValid: false, 
        message: 'Stock must be a whole number' 
      })
      expect(validateStock('invalid')).toEqual({ 
        isValid: false, 
        message: 'Stock must be a whole number' 
      })
      expect(validateStock('')).toEqual({ 
        isValid: false, 
        message: 'Stock quantity is required' 
      })
    })
  })

  describe('validateProductName', () => {
    it('validates correct product names', () => {
      expect(validateProductName('Product Name')).toEqual({ isValid: true })
      expect(validateProductName('A')).toEqual({ isValid: true })
    })

    it('rejects empty product name', () => {
      expect(validateProductName('')).toEqual({ 
        isValid: false, 
        message: 'Product name is required' 
      })
    })

    it('rejects product names that are too long', () => {
      const longName = 'A'.repeat(101)
      expect(validateProductName(longName)).toEqual({ 
        isValid: false, 
        message: `Product name must be less than ${VALIDATION.PRODUCT.NAME_MAX_LENGTH} characters` 
      })
    })
  })

  describe('validateProductDescription', () => {
    it('validates correct descriptions', () => {
      expect(validateProductDescription('Product description')).toEqual({ isValid: true })
    })

    it('rejects empty description', () => {
      expect(validateProductDescription('')).toEqual({ 
        isValid: false, 
        message: 'Product description is required' 
      })
    })

    it('rejects descriptions that are too long', () => {
      const longDescription = 'A'.repeat(1001)
      expect(validateProductDescription(longDescription)).toEqual({ 
        isValid: false, 
        message: `Description must be less than ${VALIDATION.PRODUCT.DESCRIPTION_MAX_LENGTH} characters`
      })
    })
  })

  describe('validateFileType', () => {
    it('validates allowed file types', () => {
      const jpgFile = new File([''], 'test.jpg', { type: 'image/jpeg' })
      const pngFile = new File([''], 'test.png', { type: 'image/png' })
      
      expect(validateFileType(jpgFile)).toEqual({ isValid: true })
      expect(validateFileType(pngFile)).toEqual({ isValid: true })
    })

    it('rejects disallowed file types', () => {
      const txtFile = new File([''], 'test.txt', { type: 'text/plain' })
      const pdfFile = new File([''], 'test.pdf', { type: 'application/pdf' })
      
      expect(validateFileType(txtFile)).toEqual({ 
        isValid: false, 
        message: 'File type not allowed. Allowed types: image/jpeg, image/png, image/gif, image/webp' 
      })
      expect(validateFileType(pdfFile)).toEqual({ 
        isValid: false, 
        message: 'File type not allowed. Allowed types: image/jpeg, image/png, image/gif, image/webp' 
      })
    })

    it('rejects when no file provided', () => {
      expect(validateFileType(null)).toEqual({ 
        isValid: false, 
        message: 'File is required' 
      })
    })

    it('validates with custom allowed types', () => {
      const pdfFile = new File([''], 'test.pdf', { type: 'application/pdf' })
      const customTypes = ['application/pdf', 'application/msword']
      
      expect(validateFileType(pdfFile, customTypes)).toEqual({ isValid: true })
    })
  })

  describe('validateFileSize', () => {
    it('validates files within size limit', () => {
      const smallFile = new File(['x'.repeat(1024)], 'test.jpg', { type: 'image/jpeg' }) // 1KB
      expect(validateFileSize(smallFile, 5 * 1024 * 1024)).toEqual({ isValid: true })
    })

    it('rejects files that are too large', () => {
      const largeFile = new File(['x'.repeat(6 * 1024 * 1024)], 'large.jpg', { type: 'image/jpeg' }) // 6MB
      expect(validateFileSize(largeFile, 5 * 1024 * 1024)).toEqual({ 
        isValid: false, 
        message: 'File size must be less than 5MB' 
      })
    })

    it('rejects when no file provided', () => {
      expect(validateFileSize(null)).toEqual({ 
        isValid: false, 
        message: 'File is required' 
      })
    })
  })

  describe('validateRequired', () => {
    it('validates non-empty values', () => {
      expect(validateRequired('value', 'Field')).toEqual({ isValid: true })
      expect(validateRequired(0, 'Field')).toEqual({ isValid: true })
      expect(validateRequired(false, 'Field')).toEqual({ isValid: true })
    })

    it('rejects empty values', () => {
      expect(validateRequired('', 'Field')).toEqual({ 
        isValid: false, 
        message: 'Field is required' 
      })
      expect(validateRequired(null, 'Field')).toEqual({ 
        isValid: false, 
        message: 'Field is required' 
      })
      expect(validateRequired(undefined, 'Field')).toEqual({ 
        isValid: false, 
        message: 'Field is required' 
      })
      expect(validateRequired('   ', 'Field')).toEqual({ 
        isValid: false, 
        message: 'Field is required' 
      })
    })

    it('uses custom field name in error message', () => {
      expect(validateRequired('', 'Username')).toEqual({ 
        isValid: false, 
        message: 'Username is required' 
      })
    })
  })

  describe('validateNumberRange', () => {
    it('validates numbers within range', () => {
      expect(validateNumberRange(5, 0, 10, 'Value')).toEqual({ isValid: true })
      expect(validateNumberRange(0, 0, 10, 'Value')).toEqual({ isValid: true })
      expect(validateNumberRange(10, 0, 10, 'Value')).toEqual({ isValid: true })
    })

    it('rejects numbers outside range', () => {
      expect(validateNumberRange(-1, 0, 10, 'Value')).toEqual({ 
        isValid: false, 
        message: 'Value must be at least 0' 
      })
      expect(validateNumberRange(11, 0, 10, 'Value')).toEqual({ 
        isValid: false, 
        message: 'Value must be less than 10' 
      })
    })

    it('rejects non-numbers', () => {
      expect(validateNumberRange('invalid', 0, 10, 'Value')).toEqual({ 
        isValid: false, 
        message: 'Value must be a number' 
      })
    })
  })

  describe('validateUrl', () => {
    it('validates correct URLs', () => {
      expect(validateUrl('https://example.com')).toEqual({ isValid: true })
      expect(validateUrl('http://localhost:5173')).toEqual({ isValid: true })
      expect(validateUrl('https://sub.domain.co.uk/path?query=value')).toEqual({ isValid: true })
    })

    it('allows empty URLs', () => {
      expect(validateUrl('')).toEqual({ isValid: true })
      expect(validateUrl(null)).toEqual({ isValid: true })
    })

    it('rejects invalid URLs', () => {
      expect(validateUrl('not-a-url')).toEqual({ 
        isValid: false, 
        message: 'Invalid URL format' 
      })
      expect(validateUrl('http://')).toEqual({ 
        isValid: false, 
        message: 'Invalid URL format' 
      })
    })
  })

  // Edge cases and integration tests
  describe('Edge Cases', () => {
    it('handles undefined and null values gracefully', () => {
      expect(validateEmail(undefined)).toEqual({ isValid: false, message: 'Email is required' })
      expect(validatePassword(null)).toEqual({ isValid: false, message: 'Password is required' })
      expect(validateName(undefined)).toEqual({ isValid: false, message: 'Name is required' })
    })

    it('handles whitespace-only strings', () => {
      expect(validateRequired('   ', 'Field')).toEqual({ isValid: false, message: 'Field is required' })
      expect(validateProductName('   ')).toEqual({ isValid: false, message: 'Product name is required' })
    })

    it('validates boundary values correctly', () => {
      // Minimum valid values
      expect(validatePassword('A'.repeat(VALIDATION.PASSWORD.MIN_LENGTH))).toEqual({ 
        isValid: false, // Fails complexity requirements
        message: 'Password must include uppercase, lowercase, number, and special character'
      })
      
      // Maximum valid values
      const maxLengthName = 'A'.repeat(VALIDATION.NAME.MAX_LENGTH)
      expect(validateName(maxLengthName)).toEqual({ isValid: true })
      
      const maxLengthEmail = 'a'.repeat(VALIDATION.EMAIL.MAX_LENGTH - 10) + '@test.com'
      expect(validateEmail(maxLengthEmail)).toEqual({ isValid: true })
    })
  })
})