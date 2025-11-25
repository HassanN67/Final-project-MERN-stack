import { VALIDATION } from './constants'

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {Object} Validation result
 */
export const validateEmail = (email) => {
  if (!email) {
    return { isValid: false, message: 'Email is required' }
  }

  const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i
  if (!emailRegex.test(email)) {
    return { isValid: false, message: 'Invalid email address' }
  }

  if (email.length > VALIDATION.EMAIL.MAX_LENGTH) {
    return { 
      isValid: false, 
      message: `Email must be less than ${VALIDATION.EMAIL.MAX_LENGTH} characters` 
    }
  }

  return { isValid: true }
}

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {Object} Validation result
 */
export const validatePassword = (password) => {
  if (!password) {
    return { isValid: false, message: 'Password is required' }
  }

  if (password.length < VALIDATION.PASSWORD.MIN_LENGTH) {
    return { 
      isValid: false, 
      message: `Password must be at least ${VALIDATION.PASSWORD.MIN_LENGTH} characters` 
    }
  }

  if (password.length > VALIDATION.PASSWORD.MAX_LENGTH) {
    return { 
      isValid: false, 
      message: `Password must be less than ${VALIDATION.PASSWORD.MAX_LENGTH} characters` 
    }
  }

  // Optional: Add more complex password rules
  const hasUpperCase = /[A-Z]/.test(password)
  const hasLowerCase = /[a-z]/.test(password)
  const hasNumbers = /\d/.test(password)
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password)

  if (!hasUpperCase || !hasLowerCase || !hasNumbers || !hasSpecialChar) {
    return {
      isValid: false,
      message: 'Password must include uppercase, lowercase, number, and special character'
    }
  }

  return { isValid: true }
}

/**
 * Validate name
 * @param {string} name - Name to validate
 * @returns {Object} Validation result
 */
export const validateName = (name) => {
  if (!name) {
    return { isValid: false, message: 'Name is required' }
  }

  if (name.length < VALIDATION.NAME.MIN_LENGTH) {
    return { 
      isValid: false, 
      message: `Name must be at least ${VALIDATION.NAME.MIN_LENGTH} characters` 
    }
  }

  if (name.length > VALIDATION.NAME.MAX_LENGTH) {
    return { 
      isValid: false, 
      message: `Name must be less than ${VALIDATION.NAME.MAX_LENGTH} characters` 
    }
  }

  const nameRegex = /^[a-zA-Z\s'-]+$/
  if (!nameRegex.test(name)) {
    return { isValid: false, message: 'Name can only contain letters, spaces, hyphens, and apostrophes' }
  }

  return { isValid: true }
}

/**
 * Validate phone number
 * @param {string} phone - Phone number to validate
 * @returns {Object} Validation result
 */
export const validatePhone = (phone) => {
  if (!phone) {
    return { isValid: true } // Phone is optional
  }

  const phoneRegex = /^\+?[\d\s\-()]{10,}$/
  if (!phoneRegex.test(phone)) {
    return { isValid: false, message: 'Invalid phone number format' }
  }

  return { isValid: true }
}

/**
 * Validate product price
 * @param {number} price - Price to validate
 * @returns {Object} Validation result
 */
export const validatePrice = (price) => {
  if (price === null || price === undefined || price === '') {
    return { isValid: false, message: 'Price is required' }
  }

  const numPrice = Number(price)
  if (isNaN(numPrice)) {
    return { isValid: false, message: 'Price must be a number' }
  }

  if (numPrice < VALIDATION.PRODUCT.PRICE.MIN) {
    return { 
      isValid: false, 
      message: `Price must be at least ${VALIDATION.PRODUCT.PRICE.MIN}` 
    }
  }

  if (numPrice > VALIDATION.PRODUCT.PRICE.MAX) {
    return { 
      isValid: false, 
      message: `Price must be less than ${VALIDATION.PRODUCT.PRICE.MAX}` 
    }
  }

  return { isValid: true }
}

/**
 * Validate product stock
 * @param {number} stock - Stock quantity to validate
 * @returns {Object} Validation result
 */
export const validateStock = (stock) => {
  if (stock === null || stock === undefined || stock === '') {
    return { isValid: false, message: 'Stock quantity is required' }
  }

  const numStock = Number(stock)
  if (isNaN(numStock) || !Number.isInteger(numStock)) {
    return { isValid: false, message: 'Stock must be a whole number' }
  }

  if (numStock < VALIDATION.PRODUCT.STOCK.MIN) {
    return { 
      isValid: false, 
      message: `Stock cannot be less than ${VALIDATION.PRODUCT.STOCK.MIN}` 
    }
  }

  if (numStock > VALIDATION.PRODUCT.STOCK.MAX) {
    return { 
      isValid: false, 
      message: `Stock cannot exceed ${VALIDATION.PRODUCT.STOCK.MAX}` 
    }
  }

  return { isValid: true }
}

/**
 * Validate product name
 * @param {string} name - Product name to validate
 * @returns {Object} Validation result
 */
export const validateProductName = (name) => {
  if (!name) {
    return { isValid: false, message: 'Product name is required' }
  }

  if (name.length > VALIDATION.PRODUCT.NAME_MAX_LENGTH) {
    return { 
      isValid: false, 
      message: `Product name must be less than ${VALIDATION.PRODUCT.NAME_MAX_LENGTH} characters` 
    }
  }

  return { isValid: true }
}

/**
 * Validate product description
 * @param {string} description - Product description to validate
 * @returns {Object} Validation result
 */
export const validateProductDescription = (description) => {
  if (!description) {
    return { isValid: false, message: 'Product description is required' }
  }

  if (description.length > VALIDATION.PRODUCT.DESCRIPTION_MAX_LENGTH) {
    return { 
      isValid: false, 
      message: `Description must be less than ${VALIDATION.PRODUCT.DESCRIPTION_MAX_LENGTH} characters` 
    }
  }

  return { isValid: true }
}

/**
 * Validate file type
 * @param {File} file - File to validate
 * @param {Array} allowedTypes - Allowed MIME types
 * @returns {Object} Validation result
 */
export const validateFileType = (file, allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp']) => {
  if (!file) {
    return { isValid: false, message: 'File is required' }
  }

  if (!allowedTypes.includes(file.type)) {
    return { 
      isValid: false, 
      message: `File type not allowed. Allowed types: ${allowedTypes.join(', ')}` 
    }
  }

  return { isValid: true }
}

/**
 * Validate file size
 * @param {File} file - File to validate
 * @param {number} maxSize - Maximum file size in bytes
 * @returns {Object} Validation result
 */
export const validateFileSize = (file, maxSize = 5 * 1024 * 1024) => { // 5MB default
  if (!file) {
    return { isValid: false, message: 'File is required' }
  }

  if (file.size > maxSize) {
    return { 
      isValid: false, 
      message: `File size must be less than ${maxSize / 1024 / 1024}MB` 
    }
  }

  return { isValid: true }
}

/**
 * Validate required field
 * @param {*} value - Value to validate
 * @param {string} fieldName - Name of the field for error message
 * @returns {Object} Validation result
 */
export const validateRequired = (value, fieldName = 'This field') => {
  if (!value && value !== 0) {
    return { isValid: false, message: `${fieldName} is required`}
  }

  if (typeof value === 'string' && value.trim() === '') {
    return { isValid: false, message: `${fieldName} is required` }
  }

  return { isValid: true }
}

/**
 * Validate number range
 * @param {number} value - Number to validate
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @param {string} fieldName - Field name for error message
 * @returns {Object} Validation result
 */
export const validateNumberRange = (value, min, max, fieldName = 'Value') => {
  const numValue = Number(value)
  
  if (isNaN(numValue)) {
    return { isValid: false, message: `${fieldName} must be a number` }
  }

  if (numValue < min) {
    return { isValid: false, message: `${fieldName} must be at least ${min}`}
  }

  if (numValue > max) {
    return { isValid: false, message: `${fieldName} must be less than ${max}` }
  }

  return { isValid: true }
}

/**
 * Validate URL format
 * @param {string} url - URL to validate
 * @returns {Object} Validation result
 */
export const validateUrl = (url) => {
  if (!url) {
    return { isValid: true } // URL is optional
  }

  try {
    new URL(url)
    return { isValid: true }
  } catch {
    return { isValid: false, message: 'Invalid URL format' }
  }
}