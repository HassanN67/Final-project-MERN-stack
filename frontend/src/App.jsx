// src/App.jsx
import React, { Suspense, lazy } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import { ProductProvider } from './context/ProductContext'
import { ThemeProvider } from './context/ThemeContext'

// Layout Components
import Header from './components/common/Header'
import Footer from './components/common/Footer'
import LoadingSpinner from './components/common/LoadingSpinner'
import CartSidebar from './components/cart/CartSidebar'
import ErrorBoundary from './components/common/ErrorBoundary'

// Enhanced lazy loading with error handling
const lazyLoad = (importFunc, componentName) => {
  return lazy(() => 
    importFunc()
      .then(module => ({ default: module.default }))
      .catch(error => {
        console.error(`Failed to load ${componentName}:`, error)
        return { 
          default: () => (
            <div className="min-h-screen flex items-center justify-center p-8">
              <div className="text-center max-w-md">
                <div className="text-red-500 text-4xl mb-4">⚠</div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Failed to load {componentName}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  There was an error loading this page. Please try refreshing.
                </p>
                <button 
                  onClick={() => window.location.reload()}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Refresh Page
                </button>
              </div>
            </div>
          )
        }
      })
  )
}

// Lazy loaded page components
const Home = lazyLoad(() => import('./pages/Home'), 'Home')
const Products = lazyLoad(() => import('./pages/Products'), 'Products')
const ProductDetail = lazyLoad(() => import('./pages/ProductDetail'), 'ProductDetail')
const Login = lazyLoad(() => import('./pages/Login'), 'Login')
const Register = lazyLoad(() => import('./pages/Register'), 'Register')
const Profile = lazyLoad(() => import('./pages/Profile'), 'Profile')
const Cart = lazyLoad(() => import('./pages/Cart'), 'Cart')
const Checkout = lazyLoad(() => import('./pages/Checkout'), 'Checkout')
const Orders = lazyLoad(() => import('./pages/Orders'), 'Orders')
const OrderDetail = lazyLoad(() => import('./pages/OrderDetail'), 'OrderDetail')
const NotFound = lazyLoad(() => import('./pages/NotFound'), 'NotFound')

// Admin Pages
const AdminDashboard = lazyLoad(() => import('./pages/admin/Dashboard'), 'AdminDashboard')
const AdminProducts = lazyLoad(() => import('./pages/admin/Products'), 'AdminProducts')
const AdminUsers = lazyLoad(() => import('./pages/admin/Users'), 'AdminUsers')
const AdminOrders = lazyLoad(() => import('./pages/admin/Orders'), 'AdminOrders')

// Protected Route Component
import ProtectedRoute from './components/common/ProtectedRoute'

// Loading fallback component
const PageLoading = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
    <div className="text-center">
      <LoadingSpinner size="lg" />
      <p className="mt-4 text-gray-600 dark:text-gray-400">Loading...</p>
    </div>
  </div>
)

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ProductProvider>
          <CartProvider>
            <Router>
              <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
                <Header />
                <main className="min-h-screen">
                  <ErrorBoundary>
                    <Suspense fallback={<PageLoading />}>
                      <Routes>
                        {/* Public Routes */}
                        <Route path="/" element={<Home />} />
                        <Route path="/products" element={<Products />} />
                        <Route path="/products/:id" element={<ProductDetail />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/cart" element={<Cart />} />

                        {/* Protected Routes */}
                        <Route path="/profile" element={
                          <ProtectedRoute>
                            <Profile />
                          </ProtectedRoute>
                        } />
                        <Route path="/checkout" element={
                          <ProtectedRoute>
                            <Checkout />
                          </ProtectedRoute>
                        } />
                        <Route path="/orders" element={
                          <ProtectedRoute>
                            <Orders />
                          </ProtectedRoute>
                        } />
                        <Route path="/orders/:id" element={
                          <ProtectedRoute>
                            <OrderDetail />
                          </ProtectedRoute>
                        } />

                        {/* Admin Routes */}
                        <Route path="/admin" element={
                          <ProtectedRoute requireAdmin>
                            <AdminDashboard />
                          </ProtectedRoute>
                        } />
                        <Route path="/admin/products" element={
                          <ProtectedRoute requireAdmin>
                            <AdminProducts />
                          </ProtectedRoute>
                        } />
                        <Route path="/admin/users" element={
                          <ProtectedRoute requireAdmin>
                            <AdminUsers />
                          </ProtectedRoute>
                        } />
                        <Route path="/admin/orders" element={
                          <ProtectedRoute requireAdmin>
                            <AdminOrders />
                          </ProtectedRoute>
                        } />

                        {/* 404 Route */}
                        <Route path="*" element={<NotFound />} />
                      </Routes>
                    </Suspense>
                  </ErrorBoundary>
                </main>
                <Footer />
                
                {/* Cart Sidebar */}
                <CartSidebar />
                
                {/* Toast Notifications */}
                <Toaster 
                  position="top-right"
                  toastOptions={{
                    duration: 4000,
                    style: {
                      background: '#363636',
                      color: '#fff',
                    },
                    success: {
                      duration: 3000,
                      iconTheme: {
                        primary: '#10B981',
                        secondary: '#fff',
                      },
                    },
                    error: {
                      duration: 5000,
                      iconTheme: {
                        primary: '#EF4444',
                        secondary: '#fff',
                      },
                    },
                  }}
                />
              </div>
            </Router>
          </CartProvider>
        </ProductProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App