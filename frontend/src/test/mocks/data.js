export const mockUser = {
  _id: '1',
  name: 'Test User',
  email: 'test@example.com',
  role: 'customer'
}

export const mockProduct = {
  _id: '1',
  name: 'Test Product',
  description: 'Test description',
  price: 99.99,
  image: '/test-image.jpg',
  category: 'electronics',
  inStock: true,
  rating: 4.5,
  reviewCount: 10
}

export const mockCartItem = {
  _id: '1',
  product: mockProduct,
  quantity: 2
}

export const mockOrder = {
  _id: '1',
  user: mockUser,
  items: [mockCartItem],
  total: 199.98,
  status: 'pending',
  createdAt: '2024-01-01T00:00:00.000Z'
}