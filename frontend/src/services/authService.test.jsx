import { describe, it, expect, vi, beforeEach } from 'vitest'
import { authService } from './authService'

// Mock api
vi.mock('./api', () => ({
  default: {
    post: vi.fn(),
    get: vi.fn(),
    put: vi.fn()
  }
}))

// Mock toast
vi.mock('react-hot-toast', () => ({
  default: {
    success: vi.fn(),
    error: vi.fn()
  }
}))

import api from './api'
import toast from 'react-hot-toast'

describe('authService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('login', () => {
    it('successfully logs in user', async () => {
      const mockResponse = {
        data: {
          user: { name: 'Test User', email: 'test@example.com' },
          token: 'fake-token'
        }
      }
      api.post.mockResolvedValue(mockResponse)

      const credentials = { email: 'test@example.com', password: 'password' }
      const result = await authService.login(credentials)

      expect(api.post).toHaveBeenCalledWith('/auth/login', credentials)
      expect(toast.success).toHaveBeenCalledWith('Welcome back, Test User!')
      expect(result).toEqual(mockResponse.data)
    })

    it('handles login failure', async () => {
      const error = { response: { data: { message: 'Invalid credentials' } } }
      api.post.mockRejectedValue(error)

      const credentials = { email: 'test@example.com', password: 'wrong' }
      
      await expect(authService.login(credentials)).rejects.toEqual(error)
      expect(toast.error).toHaveBeenCalledWith('Invalid credentials')
    })
  })
})