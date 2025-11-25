const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test routes
app.use('/api/auth', require('../routes/auth'));

// Health check for tests
app.get('/test-health', (req, res) => {
  res.json({ status: 'OK' });
});

module.exports = app;