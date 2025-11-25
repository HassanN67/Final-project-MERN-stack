import { PRODUCT_CATEGORY_LABELS } from './constants'

/**
 * Format product category name
 * @param {string} category - Category key
 * @returns {string} Formatted category name
 */
export const formatCategory = (category) => {
  return PRODUCT_CATEGORY_LABELS[category] || 'Other'
}

/**
 * Format order ID for display
 * @param {string} orderId - Order ID
 * @returns {string} Formatted order ID
 */
export const formatOrderId = (orderId) => {
  if (!orderId) return ''
  return `#${orderId.slice(-8).toUpperCase()}`
}

/**
 * Format credit card number for display
 * @param {string} cardNumber - Credit card number
 * @returns {string} Formatted card number
 */
export const formatCreditCard = (cardNumber) => {
  if (!cardNumber) return ''
  const lastFour = cardNumber.slice(-4)
  return `•••• •••• •••• ${lastFour}`
}

/**
 * Format phone number for display
 * @param {string} phone - Phone number
 * @returns {string} Formatted phone number
 */
export const formatPhone = (phone) => {
  if (!phone) return ''
  
  // Remove all non-digit characters
  const cleaned = phone.replace(/\D/g, '')
  
  // Format based on length
  if (cleaned.length === 10) {
    return cleaned.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3')
  } else if (cleaned.length === 11) {
    return cleaned.replace(/(\d{1})(\d{3})(\d{3})(\d{4})/, '+$1 ($2) $3-$4')
  }
  
  return phone
}

/**
 * Format address for display
 * @param {Object} address - Address object
 * @returns {string} Formatted address
 */
export const formatAddress = (address) => {
  if (!address) return ''
  
  const parts = [
    address.street,
    address.city,
    address.state,
    address.zipCode,
    address.country
  ].filter(Boolean)
  
  return parts.join(', ')
}

/**
 * Format rating stars
 * @param {number} rating - Rating value (0-5)
 * @param {number} maxStars - Maximum number of stars
 * @returns {Array} Array of star objects
 */
export const formatRating = (rating, maxStars = 5) => {
  const stars = []
  const fullStars = Math.floor(rating)
  const hasHalfStar = rating % 1 !== 0

  for (let i = 1; i <= maxStars; i++) {
    if (i <= fullStars) {
      stars.push({ type: 'full', value: i })
    } else if (i === fullStars + 1 && hasHalfStar) {
      stars.push({ type: 'half', value: i })
    } else {
      stars.push({ type: 'empty', value: i })
    }
  }

  return stars
}

/**
 * Format social media handle
 * @param {string} handle - Social media handle
 * @param {string} platform - Platform name
 * @returns {string} Formatted handle
 */
export const formatSocialHandle = (handle, platform) => {
  if (!handle) return ''
  
  switch (platform.toLowerCase()) {
    case 'twitter':
    case 'x':
      return handle.startsWith('@') ? handle : `@${handle}`
    case 'instagram':
    case 'tiktok':
      return handle.startsWith('@') ? handle : `@${handle}`
    default:
      return handle
  }
}

/**
 * Format file type icon
 * @param {string} fileName - File name
 * @returns {string} File type icon class
 */
export const formatFileIcon = (fileName) => {
  if (!fileName) return 'file'
  
  const extension = fileName.split('.').pop().toLowerCase()
  
  const iconMap = {
    // Documents
    pdf: 'file-text',
    doc: 'file-text',
    docx: 'file-text',
    txt: 'file-text',
    
    // Images
    jpg: 'image',
    jpeg: 'image',
    png: 'image',
    gif: 'image',
    webp: 'image',
    svg: 'image',
    
    // Archives
    zip: 'archive',
    rar: 'archive',
    '7z': 'archive',
    
    // Default
    default: 'file'
  }
  
  return iconMap[extension] || iconMap.default
}

/**
 * Format relative time
 * @param {string|Date} date - Date to format
 * @returns {string} Relative time string
 */
export const formatRelativeTime = (date) => {
  if (!date) return ''
  
  const dateObj = typeof date === 'string' ? new Date(date) : date
  const now = new Date()
  const diffInSeconds = Math.floor((now - dateObj) / 1000)
  
  if (diffInSeconds < 60) {
    return 'just now'
  }
  
  const diffInMinutes = Math.floor(diffInSeconds / 60)
  if (diffInMinutes < 60) {
    return `${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''} ago`
  }
  
  const diffInHours = Math.floor(diffInMinutes / 60)
  if (diffInHours < 24) {
    return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`
  }
  
  const diffInDays = Math.floor(diffInHours / 24)
  if (diffInDays < 7) {
    return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`
  }
  
  const diffInWeeks = Math.floor(diffInDays / 7)
  if (diffInWeeks < 4) {
    return `${diffInWeeks} week${diffInWeeks > 1 ? 's' : ''} ago`
  }
  
  return formatDate(dateObj)
}

/**
 * Format number with commas
 * @param {number} number - Number to format
 * @returns {string} Formatted number
 */
export const formatNumber = (number) => {
  if (typeof number !== 'number' || isNaN(number)) {
    return '0'
  }
  
  return new Intl.NumberFormat('en-US').format(number)
}

/**
 * Format percentage
 * @param {number} value - Percentage value (0-100)
 * @param {number} decimals - Number of decimal places
 * @returns {string} Formatted percentage
 */
export const formatPercentage = (value, decimals = 0) => {
  if (typeof value !== 'number' || isNaN(value)) {
    return '0%'
  }
  
  return `${value.toFixed(decimals)}%`
}