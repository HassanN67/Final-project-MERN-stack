# Final-project-MERN-stack
Final project
🛍 Modern E-Commerce Store

A full-stack modern e-commerce application built with React, Node.js, and MongoDB. Features a beautiful, responsive design with complete shopping cart functionality, user authentication, and product management.

https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=600&fit=crop

✨ Features

🎨 Frontend Features

· Modern UI/UX - Beautiful gradient designs with smooth animations
· Responsive Design - Works perfectly on all devices
· Product Catalog - Browse, search, and filter products
· Shopping Cart - Add, remove, and manage cart items
· User Authentication - Login, register, and profile management
· Order Management - Complete checkout and order tracking
· Dark/Light Theme - Built-in theme support

🔧 Technical Features

· React 18 - Modern React with hooks and context
· Vite - Fast development and building
· Tailwind CSS - Utility-first CSS framework
· React Router - Client-side routing
· Context API - State management
· Backend Integration - RESTful API connectivity

🚀 Backend Features

· RESTful API - Clean and structured API design
· JWT Authentication - Secure user authentication
· MongoDB - NoSQL database for flexibility
· Input Validation - Robust data validation
· Error Handling - Comprehensive error management
· CORS Enabled - Cross-origin resource sharing

🏗 Project Structure


frontend/
├── src/
│   ├── components/
│   │   ├── common/          # Reusable components
│   │   ├── products/        # Product-related components
│   │   └── cart/           # Cart components
│   ├── contexts/           # React contexts for state management
│   ├── pages/              # Page components
│   ├── services/           # API service layers
│   └── hooks/              # Custom React hooks
│
backend/
├── routes/                 # API route handlers
├── models/                 # Database models
├── middleware/             # Custom middleware
├── controllers/            # Business logic
└── config/                 # Configuration files


🛠 Installation & Setup

Prerequisites

· Node.js (v16 or higher)
· MongoDB (v4.4 or higher)
· npm or yarn

Frontend Setup

1. Navigate to frontend directory
   bash
   cd frontend
   
2. Install dependencies
   bash
   npm install
   
3. Environment Configuration
   Create a .env file in the frontend directory:
   env
   VITE_API_URL=http://localhost:5000/api
   
4. Start development server
   bash
   npm run dev
   
   The frontend will be available at http://localhost:5173

Backend Setup

1. Navigate to backend directory
   bash
   cd backend
   
2. Install dependencies
   bash
   npm install
   
3. Environment Configuration
   Create a .env file in the backend directory:
   env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/ecommerce
   JWT_SECRET=your_jwt_secret_key
   NODE_ENV=development
   
4. Start the server
   bash
   npm run dev
   
   The backend API will be available at http://localhost:5000

📚 API Endpoints

Authentication

· POST /api/auth/register - User registration
· POST /api/auth/login - User login
· GET /api/auth/me - Get user profile
· PUT /api/auth/profile - Update user profile
· PUT /api/auth/password - Change password

Products

· GET /api/products - Get all products
· GET /api/products/featured - Get featured products
· GET /api/products/search - Search products
· GET /api/products/:id - Get product by ID

Cart

· GET /api/cart - Get user cart
· POST /api/cart/add - Add item to cart
· PUT /api/cart/update/:itemId - Update cart item
· DELETE /api/cart/remove/:itemId - Remove from cart
· DELETE /api/cart/clear - Clear cart

Orders

· POST /api/orders - Create order
· GET /api/orders - Get user orders
· GET /api/orders/:id - Get order by ID

🎯 Key Components

ProductCard

Modern product card with:

· Image display with fallback
· Add to cart functionality
· Price display with discounts
· Rating and reviews
· Stock status indicators

Cart System

Dual-mode cart supporting:

· Authenticated users - Cart stored in backend
· Guest users - Cart stored in localStorage
· Automatic sync - Seamless transition between modes

Responsive Design

· Mobile-first approach
· Flexible grid layouts
· Touch-friendly interfaces
· Optimized for all screen sizes

🎨 Styling & Design

Design System

· Colors: Modern gradient palette
· Typography: Clean, readable fonts
· Spacing: Consistent spacing scale
· Components: Reusable with variants

Tailwind CSS Features

· Utility-first CSS classes
· Responsive design utilities
· Dark mode support
· Custom configuration

🔒 Security Features

· JWT token-based authentication
· Input sanitization and validation
· CORS configuration
· Environment variable protection
· Password hashing

🚀 Deployment

Frontend Deployment (Vercel/Netlify)

bash
npm run build


Backend Deployment (Heroku/Railway)

· Set environment variables
· Configure MongoDB Atlas
· Deploy with git push

📱 Browser Support

· Chrome (latest)
· Firefox (latest)
· Safari (latest)
· Edge (latest)

🤝 Contributing

1. Fork the repository
2. Create a feature branch (git checkout -b feature/amazing-feature)
3. Commit your changes (git commit -m 'Add some amazing feature')
4. Push to the branch (git push origin feature/amazing-feature)
5. Open a Pull Request

📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

🛟 Support

If you encounter any issues or have questions:

1. Check the Issues page
2. Create a new issue with detailed information
3. Contact the development team

🙏 Acknowledgments

· Unsplash for product images
· Tailwind CSS for the amazing utility framework
· React community for excellent documentation and tools

---

Built with ❤ using Modern Web Technologies

---

<div align="center">

🚀 Ready to start selling?

Get your modern e-commerce store up and running today!

Get Started | View Demo | Documentation

</div>