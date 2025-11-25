import { http, HttpResponse } from 'msw'

export const handlers = [
  // Auth endpoints
  http.post('http://localhost:5173/api/auth/login', async ({ request }) => {
    const { email, password } = await request.json()
    
    if (email === 'test@example.com' && password === 'password') {
      return HttpResponse.json({
        user: {
          _id: '1',
          name: 'Test User',
          email: 'test@example.com',
          role: 'customer'
        },
        token: 'fake-jwt-token'
      })
    }
    
    return new HttpResponse(null, { status: 401 })
  }),

  http.get('http://localhost:5173/api/auth/profile', () => {
    return HttpResponse.json({
      _id: '1',
      name: 'Test User',
      email: 'test@example.com',
      role: 'customer'
    })
  }),

  // Product endpoints
  http.get('http://localhost:5173/api/products', () => {
    return HttpResponse.json([
      {
        _id: '1',
        name: 'Test Product 1',
        description: 'Test description 1',
        price: 99.99,
        image: '/test-image.jpg',
        inStock: true,
        rating: 4.5
      },
      {
        _id: '2',
        name: 'Test Product 2',
        description: 'Test description 2',
        price: 149.99,
        image: '/test-image2.jpg',
        inStock: true,
        rating: 4.2
      }
    ])
  }),

  http.get('http://localhost:5173/api/products/1', () => {
    return HttpResponse.json({
      _id: '1',
      name: 'Test Product 1',
      description: 'Test description 1',
      price: 99.99,
      image: '/test-image.jpg',
      inStock: true,
      rating: 4.5,
      category: 'electronics',
      brand: 'Test Brand'
    })
  }),

  // Cart endpoints
  http.get('http://localhost:5173/api/cart', () => {
    return HttpResponse.json([])
  }),

  http.post('http://localhost:5173/api/cart/add', () => {
    return HttpResponse.json([
      {
        product: {
          _id: '1',
          name: 'Test Product 1',
          price: 99.99
        },
        quantity: 1
      }
    ])
  })
]