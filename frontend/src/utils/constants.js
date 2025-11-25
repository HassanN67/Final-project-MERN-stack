// Application Constants
export const APP_CONFIG = {
  NAME: 'ShopEasy',
  VERSION: '1.0.0',
  DESCRIPTION: 'Your one-stop e-commerce solution',
  SUPPORT_EMAIL: 'support@shopeasy.com',
  PHONE: '+1 (555) 123-4567'
}

// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    PROFILE: '/auth/profile',
    LOGOUT: '/auth/logout',
    CHANGE_PASSWORD: '/auth/change-password',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password'
  },
  PRODUCTS: {
    BASE: '/products',
    FEATURED: '/products/featured',
    CATEGORIES: '/products/categories',
    SEARCH: '/products/search'
  },
  CART: {
    BASE: '/cart',
    ADD: '/cart/add',
    UPDATE: '/cart/update',
    REMOVE: '/cart/remove',
    CLEAR: '/cart/clear'
  },
  ORDERS: {
    BASE: '/orders',
    STATUS: '/orders/status'
  },
  UPLOAD: {
    BASE: '/upload',
    MULTIPLE: '/upload/multiple'
  }
}

// Order Status Constants
export const ORDER_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled'
}

export const ORDER_STATUS_LABELS = {
  [ORDER_STATUS.PENDING]: 'Pending',
  [ORDER_STATUS.PROCESSING]: 'Processing',
  [ORDER_STATUS.SHIPPED]: 'Shipped',
  [ORDER_STATUS.DELIVERED]: 'Delivered',
  [ORDER_STATUS.CANCELLED]: 'Cancelled'
}

export const ORDER_STATUS_COLORS = {
  [ORDER_STATUS.PENDING]: 'yellow',
  [ORDER_STATUS.PROCESSING]: 'blue',
  [ORDER_STATUS.SHIPPED]: 'purple',
  [ORDER_STATUS.DELIVERED]: 'green',
  [ORDER_STATUS.CANCELLED]: 'red'
}

// Product Constants
export const PRODUCT_CATEGORIES = {
  ELECTRONICS: 'electronics',
  CLOTHING: 'clothing',
  BOOKS: 'books',
  HOME: 'home',
  SPORTS: 'sports',
  BEAUTY: 'beauty',
  TOYS: 'toys',
  OTHER: 'other'
}

export const PRODUCT_CATEGORY_LABELS = {
  [PRODUCT_CATEGORIES.ELECTRONICS]: 'Electronics',
  [PRODUCT_CATEGORIES.CLOTHING]: 'Clothing',
  [PRODUCT_CATEGORIES.BOOKS]: 'Books',
  [PRODUCT_CATEGORIES.HOME]: 'Home & Garden',
  [PRODUCT_CATEGORIES.SPORTS]: 'Sports & Outdoors',
  [PRODUCT_CATEGORIES.BEAUTY]: 'Beauty & Personal Care',
  [PRODUCT_CATEGORIES.TOYS]: 'Toys & Games',
  [PRODUCT_CATEGORIES.OTHER]: 'Other'
}

// Payment Methods
export const PAYMENT_METHODS = {
  CREDIT_CARD: 'credit_card',
  PAYPAL: 'paypal',
  STRIPE: 'stripe'
}

// Shipping Options
export const SHIPPING_OPTIONS = {
  STANDARD: {
    id: 'standard',
    name: 'Standard Shipping',
    price: 4.99,
    deliveryDays: '5-7 business days'
  },
  EXPRESS: {
    id: 'express',
    name: 'Express Shipping',
    price: 9.99,
    deliveryDays: '2-3 business days'
  },
  NEXT_DAY: {
    id: 'next_day',
    name: 'Next Day Delivery',
    price: 19.99,
    deliveryDays: '1 business day'
  }
}

// Validation Constants
export const VALIDATION = {
  PASSWORD: {
    MIN_LENGTH: 6,
    MAX_LENGTH: 128
  },
  NAME: {
    MIN_LENGTH: 2,
    MAX_LENGTH: 50
  },
  EMAIL: {
    MAX_LENGTH: 255
  },
  PRODUCT: {
    NAME_MAX_LENGTH: 100,
    DESCRIPTION_MAX_LENGTH: 1000,
    PRICE: {
      MIN: 0,
      MAX: 1000000
    },
    STOCK: {
      MIN: 0,
      MAX: 10000
    }
  }
}

// Local Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'token',
  CART: 'cart',
  THEME: 'theme',
  USER_PREFERENCES: 'user_preferences'
}

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'Please log in to continue.',
  FORBIDDEN: 'You do not have permission to perform this action.',
  NOT_FOUND: 'The requested resource was not found.',
  SERVER_ERROR: 'Server error. Please try again later.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  UNKNOWN_ERROR: 'An unexpected error occurred.'
}