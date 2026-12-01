
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const Product = require('./models/Product');

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection reuse for Vercel requests
let connectionPromise;

async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI environment variable is missing');
  }

  if (!connectionPromise) {
    connectionPromise = mongoose.connect(process.env.MONGO_URI)
      .catch((error) => {
        connectionPromise = null;
        throw error;
      });
  }

  await connectionPromise;
}

// Connect to MongoDB before handling API requests
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    next(error);
  }
});

// Home route
app.get('/', (req, res) => {
  res.send('ShopEase Backend is Running!');
});

// API test route
app.get('/api/test', (req, res) => {
  res.json({
    success: true,
    message: 'ShopEase API is working successfully!'
  });
});

// Get all products
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find();

    res.json({
      success: true,
      count: products.length,
      products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Add one product
app.post('/api/products', async (req, res) => {
  try {
    const product = await Product.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Product added successfully!',
      product
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// Bulk import products
app.post('/api/products/bulk', async (req, res) => {
  try {
    const items = req.body.products;

    if (!Array.isArray(items) || !items.length) {
      return res.status(400).json({
        success: false,
        message: 'Products array required'
      });
    }

    const docs = items.map((p) => ({
      name: p.name,
      category: p.category,
      price: p.price,
      description:
        typeof p.details === 'string'
          ? p.details
          : p.description || '',
      image: p.image || '',
      stock: p.stock ?? 10,
      label: p.label || ''
    }));

    const saved = await Product.insertMany(docs);

    res.status(201).json({
      success: true,
      count: saved.length,
      message: 'Products imported successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// Error handler
app.use((error, req, res, next) => {
  console.error('API Error:', error.message);

  res.status(500).json({
    success: false,
    message: 'Server error. Please try again.'
  });
});

// Local development only
if (require.main === module) {
  const PORT = Number(process.env.PORT) || 5000;

  connectDB()
    .then(() => {
      console.log('MongoDB connected successfully!');

      app.listen(PORT, '0.0.0.0', () => {
        console.log(`ShopEase server running at http://localhost:${PORT}`);
      });
    })
    .catch((error) => {
      console.error('Startup error:', error.message);
      process.exitCode = 1;
    });
}

// Export Express app for Vercel
module.exports = app;
