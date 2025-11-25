const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// Initialize Express app
const app = express();

// ===== MIDDLEWARE =====
app.use(cors({
  origin: ['http://localhost:5000', 'http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Import User model
const User = require('./models/User');

// ===== BASIC ROUTES =====
app.get('/', (req, res) => {
  res.json({ 
    success: true, 
    message: '🚀 Server is running!',
    timestamp: new Date().toISOString()
  });
});

app.get('/api', (req, res) => {
  res.json({ 
    success: true, 
    message: '✅ API is working!',
    endpoints: {
      products: [
        'GET /api/products',
        'GET /api/products/:id',
        'GET /api/products/featured',
        'GET /api/products/search?q=query'
      ],
      auth: [
        'POST /api/auth/register',
        'POST /api/auth/login', 
        'GET /api/auth/me'
      ],
      cart: [
        'GET /api/cart',
        'POST /api/cart/add',
        'PUT /api/cart/update/:id',
        'DELETE /api/cart/remove/:id',
        'DELETE /api/cart/clear'
      ]
    }
  });
});

// ===== AUTH ROUTES =====
app.post('/api/auth/register', async (req, res) => {
  try {
    console.log('👤 POST /api/auth/register called with:', { 
      ...req.body, 
      password: '[HIDDEN]' 
    });
    
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, and password'
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email'
      });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password: await bcrypt.hash(password, 10)
    });

    // Generate token
    const token = jwt.sign(
      { userId: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );

    console.log('✅ User registered successfully:', user.email);

    res.json({
      success: true,
      data: {
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      },
      message: 'Registration successful'
    });

  } catch (error) {
    console.error('❌ Registration error:', error);
    
    // Handle MongoDB duplicate key error
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Server error during registration'
    });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    console.log('🔑 POST /api/auth/login called with:', { 
      email: req.body.email, 
      password: '[HIDDEN]' 
    });
    
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
    }

    // Find user and include password for comparison
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Generate token
    const token = jwt.sign(
      { userId: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );

    console.log('✅ User logged in successfully:', user.email);

    res.json({
      success: true,
      data: {
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      },
      message: 'Login successful'
    });

  } catch (error) {
    console.error('❌ Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during login'
    });
  }
});

app.get('/api/auth/me', async (req, res) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'No token provided'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    const user = await User.findById(decoded.userId);
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      },
      message: 'User profile fetched successfully'
    });

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid token'
    });
  }
});

// ===== PRODUCT ROUTES =====

// GET all products
app.get('/api/products', async (req, res) => {
  try {
    console.log('📦 GET /api/products called');
    
    const products = [
      {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        price: 99.99,
        description: "High-quality wireless headphones with noise cancellation",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
        category: "Electronics",
        inStock: true,
        rating: 4.5,
        reviews: 128,
        featured: true
      },
      {
        id: 2,
        name: "Smart Watch",
        price: 199.99,
        description: "Feature-rich smartwatch with health monitoring",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        category: "Electronics",
        inStock: true,
        rating: 4.3,
        reviews: 89,
        featured: true
      },
      {
        id: 3,
        name: "Laptop Backpack",
        price: 49.99,
        description: "Durable laptop backpack with USB charging port",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
        category: "Accessories",
        inStock: true,
        rating: 4.7,
        reviews: 203,
        featured: false
      }
    ];

    res.json({
      success: true,
      data: products,
      count: products.length,
      message: 'Products fetched successfully'
    });
  } catch (error) {
    console.error('❌ Get products error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching products'
    });
  }
});

// GET featured products
app.get('/api/products/featured', async (req, res) => {
  try {
    console.log('⭐ GET /api/products/featured called');
    
    const featuredProducts = [
      {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        price: 99.99,
        description: "High-quality wireless headphones with noise cancellation",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
        category: "Electronics",
        inStock: true,
        rating: 4.5,
        reviews: 128,
        featured: true
      },
      {
        id: 2,
        name: "Smart Watch",
        price: 199.99,
        description: "Feature-rich smartwatch with health monitoring",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        category: "Electronics",
        inStock: true,
        rating: 4.3,
        reviews: 89,
        featured: true
      }
    ];

    res.json({
      success: true,
      data: featuredProducts,
      message: 'Featured products fetched successfully'
    });
  } catch (error) {
    console.error('❌ Get featured products error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching featured products'
    });
  }
});

// GET single product by ID
app.get('/api/products/:id', async (req, res) => {
  try {
    const productId = parseInt(req.params.id);
    console.log(`🔍 GET /api/products/${productId} called`);

    const products = {
      1: {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        price: 99.99,
        description: "High-quality wireless headphones with noise cancellation. Perfect for music lovers and professionals who need focus.",
        images: [
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
          "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500"
        ],
        category: "Electronics",
        inStock: true,
        rating: 4.5,
        reviews: 128,
        features: [
          "Noise cancellation",
          "30-hour battery life",
          "Fast charging",
          "Comfortable fit"
        ],
        specifications: {
          "Battery": "30 hours",
          "Connectivity": "Bluetooth 5.0",
          "Weight": "250g",
          "Color": "Black"
        }
      },
      2: {
        id: 2,
        name: "Smart Watch",
        price: 199.99,
        description: "Feature-rich smartwatch with health monitoring and smartphone integration.",
        images: [
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
        ],
        category: "Electronics",
        inStock: true,
        rating: 4.3,
        reviews: 89,
        features: [
          "Heart rate monitor",
          "GPS tracking",
          "Water resistant",
          "Sleep tracking"
        ],
        specifications: {
          "Display": "1.5 inch AMOLED",
          "Battery": "7 days",
          "Compatibility": "iOS & Android",
          "Water Resistance": "50m"
        }
      }
    };

    const product = products[productId];

    if (!product) {
      return res.status(404).json({
        success: false,
        message: `Product with ID ${productId} not found`
      });
    }

    res.json({
      success: true,
      data: product,
      message: 'Product fetched successfully'
    });
  } catch (error) {
    console.error('❌ Get product error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching product'
    });
  }
});

// SEARCH products
app.get('/api/products/search', async (req, res) => {
  try {
    const { q } = req.query;
    console.log(`🔎 GET /api/products/search called with query: ${q}`);

    if (!q) {
      return res.status(400).json({
        success: false,
        message: 'Search query is required'
      });
    }

    const allProducts = [
      {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        price: 99.99,
        description: "High-quality wireless headphones with noise cancellation",
        category: "Electronics"
      },
      {
        id: 2,
        name: "Smart Watch",
        price: 199.99,
        description: "Feature-rich smartwatch with health monitoring",
        category: "Electronics"
      },
      {
        id: 3,
        name: "Laptop Backpack",
        price: 49.99,
        description: "Durable laptop backpack with USB charging port",
        category: "Accessories"
      }
    ];

    const searchResults = allProducts.filter(product => 
      product.name.toLowerCase().includes(q.toLowerCase()) ||
      product.description.toLowerCase().includes(q.toLowerCase()) ||
      product.category.toLowerCase().includes(q.toLowerCase())
    );

    res.json({
      success: true,
      data: searchResults,
      count: searchResults.length,
      message: `Found ${searchResults.length} products for "${q}"`
    });
  } catch (error) {
    console.error('❌ Search products error:', error);
    res.status(500).json({
      success: false,
      message: 'Error searching products'
    });
  }
});

// ===== CART ROUTES =====

// GET cart
app.get('/api/cart', async (req, res) => {
  try {
    console.log('🛒 GET /api/cart called');
    
    const cart = {
      items: [],
      total: 0,
      itemCount: 0
    };

    res.json({
      success: true,
      data: cart,
      message: 'Cart fetched successfully'
    });
  } catch (error) {
    console.error('❌ Get cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching cart'
    });
  }
});

// POST add to cart
app.post('/api/cart/add', async (req, res) => {
  try {
    console.log('➕ POST /api/cart/add called with:', req.body);
    
    const { productId, quantity = 1 } = req.body;

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: 'Product ID is required'
      });
    }

    const cartItem = {
      id: Date.now(),
      productId: parseInt(productId),
      quantity: parseInt(quantity),
      addedAt: new Date().toISOString()
    };

    res.json({
      success: true,
      data: cartItem,
      message: 'Item added to cart successfully'
    });
  } catch (error) {
    console.error('❌ Add to cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Error adding item to cart'
    });
  }
});

// PUT update cart item
app.put('/api/cart/update/:itemId', async (req, res) => {
  try {
    const { itemId } = req.params;
    const { quantity } = req.body;
    
    console.log(`✏️ PUT /api/cart/update/${itemId} called with:`, req.body);

    if (!quantity || quantity < 0) {
      return res.status(400).json({
        success: false,
        message: 'Valid quantity is required'
      });
    }

    const updatedItem = {
      id: parseInt(itemId),
      quantity: parseInt(quantity),
      updatedAt: new Date().toISOString()
    };

    res.json({
      success: true,
      data: updatedItem,
      message: 'Cart item updated successfully'
    });
  } catch (error) {
    console.error('❌ Update cart item error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating cart item'
    });
  }
});

// DELETE remove from cart
app.delete('/api/cart/remove/:itemId', async (req, res) => {
  try {
    const { itemId } = req.params;
    console.log(`🗑️ DELETE /api/cart/remove/${itemId} called`);

    res.json({
      success: true,
      message: 'Item removed from cart successfully',
      removedItemId: parseInt(itemId)
    });
  } catch (error) {
    console.error('❌ Remove from cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Error removing item from cart'
    });
  }
});

// DELETE clear cart
app.delete('/api/cart/clear', async (req, res) => {
  try {
    console.log('🧹 DELETE /api/cart/clear called');

    res.json({
      success: true,
      message: 'Cart cleared successfully'
    });
  } catch (error) {
    console.error('❌ Clear cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Error clearing cart'
    });
  }
});

// ===== DATABASE CONNECTION =====
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
      process.env.MONGODB_URI || 'mongodb://localhost:27017/mern-app'
    );
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('❌ Database connection error:', error);
    process.exit(1);
  }
};

// ===== SERVER START =====
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  
  app.listen(PORT, () => {
    console.log('\n' + '='.repeat(50));
    console.log('🚀 Server successfully started!');
    console.log('='.repeat(50));
    console.log(`📍 Port: ${PORT}`);
    console.log(`🌐 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`🔧 CORS enabled for: localhost:5000, localhost:5173`);
    console.log('\n📋 Available Routes:');
    console.log('   GET  /');
    console.log('   GET  /api');
    console.log('   GET  /api/products');
    console.log('   GET  /api/products/1');
    console.log('   GET  /api/products/featured');
    console.log('   GET  /api/products/search?q=query');
    console.log('   POST /api/auth/register');
    console.log('   POST /api/auth/login');
    console.log('   GET  /api/auth/me');
    console.log('   GET  /api/cart');
    console.log('   POST /api/cart/add');
    console.log('   PUT  /api/cart/update/:id');
    console.log('   DELETE /api/cart/remove/:id');
    console.log('   DELETE /api/cart/clear');
    console.log('\n🔗 Test URLs:');
    console.log(`   http://localhost:${PORT}/`);
    console.log(`   http://localhost:${PORT}/api/products`);
    console.log(`   http://localhost:${PORT}/api/products/1`);
    console.log(`   http://localhost:${PORT}/api/cart`);
    console.log('='.repeat(50) + '\n');
  });
};

// Error handlers
process.on('unhandledRejection', (err, promise) => {
  console.log('❌ Unhandled Rejection at:', promise, 'reason:', err);
});

process.on('uncaughtException', (err) => {
  console.log('❌ Uncaught Exception thrown:', err);
  process.exit(1);
});

// Start the server
startServer();

module.exports = app;