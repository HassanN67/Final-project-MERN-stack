require('dotenv').config();

const config = {
  // Server
  env: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 5000,
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5000',

  // Database
  database: {
    uri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ecommerce-pro',
    testUri: process.env.MONGODB_TEST_URI || 'mongodb://127.0.0.1:27017/ecommerce-pro-test',
  },

  // JWT
  jwt: {
    secret: process.env.JWT_SECRET || 'fallback-secret-key',
    expiresIn: process.env.JWT_EXPIRES_IN || '30d',
  },

  // Security
  bcryptRounds: parseInt(process.env.BCRYPT_ROUNDS) || 12,

  // Stripe
  stripe: {
    secretKey: process.env.STRIPE_SECRET_KEY,
    webhookSecret: process.env.STRIPE_WEBHOOK_SECRET,
  },
};

module.exports = config;