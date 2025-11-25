require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');

const sampleProducts = [
  {
    name: "Wireless Bluetooth Headphones",
    description: "High-quality wireless headphones with active noise cancellation, perfect for immersive audio experience. Features 30-hour battery life and comfortable over-ear design.",
    shortDescription: "Premium noise-cancelling wireless headphones",
    price: 199.99,
    comparePrice: 249.99,
    category: "electronics",
    brand: "AudioPro",
    inventory: 50,
    lowStockAlert: 5,
    sku: "AUDIO-WBHP-001",
    images: [
      {
        url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
        alt: "Wireless Bluetooth Headphones",
        isPrimary: true
      }
    ],
    tags: ["wireless", "bluetooth", "noise-cancelling", "audio", "headphones"],
    featured: true,
    published: true
  },
  {
    name: "Smart Fitness Watch",
    description: "Advanced smartwatch with comprehensive health tracking, GPS, and smartphone connectivity. Monitor your heart rate, sleep patterns, and daily activity with precision.",
    shortDescription: "Advanced health and fitness tracking smartwatch",
    price: 299.99,
    comparePrice: 349.99,
    category: "electronics",
    brand: "FitTech",
    inventory: 30,
    lowStockAlert: 3,
    sku: "FIT-SMWT-002",
    images: [
      {
        url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
        alt: "Smart Fitness Watch",
        isPrimary: true
      }
    ],
    tags: ["smartwatch", "fitness", "health", "wearable", "gps"],
    featured: true,
    published: true
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ecommerce-pro');
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log('✅ Cleared existing data');

    // Create admin user
    const adminUser = new User({
      username: 'admin',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'admin',
      profile: {
        firstName: 'Admin',
        lastName: 'User'
      }
    });
    await adminUser.save();
    console.log('✅ Admin user created: admin@example.com / admin123');

    // Create regular user
    const regularUser = new User({
      username: 'john_doe',
      email: 'john@example.com',
      password: 'password123',
      profile: {
        firstName: 'John',
        lastName: 'Doe'
      }
    });
    await regularUser.save();
    console.log('✅ Regular user created: john@example.com / password123');

    // Insert sample products
    await Product.insertMany(sampleProducts);
    console.log(`✅ ${sampleProducts.length} sample products inserted`);

    console.log('🎉 Database seeded successfully!');
    console.log('\n📋 Sample Accounts:');
    console.log('   Admin: admin@example.com / admin123');
    console.log('   User:  john@example.com / password123');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();