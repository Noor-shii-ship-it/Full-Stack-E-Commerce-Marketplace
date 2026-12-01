
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const Product = require('./models/Product');

const app = express();

app.use(cors());
app.use(express.json());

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

// Add a new product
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

// Connect MongoDB and start server
const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected successfully!');

    const server = app.listen(PORT, '0.0.0.0', () => {
      console.log(`ShopEase server running at http://localhost:${PORT}`);
    });

    server.on('error', (error) => {
      console.error('Server error:', error.message);
    });

  } catch (error) {
    console.error('Startup error:', error.message);
    process.exitCode = 1;
  }
}

startServer();
app.post("/api/products/bulk", async (req,res)=>{try{const items=req.body.products;if(!Array.isArray(items)||!items.length)return res.status(400).json({success:false,message:"Products array required"});const docs=items.map(p=>({name:p.name,category:p.category,price:p.price,description:typeof p.details==="string"?p.details:p.description||"",image:p.image||"",stock:p.stock??10,label:p.label||""}));const saved=await Product.insertMany(docs);res.status(201).json({success:true,count:saved.length,message:"Products imported successfully"});}catch(e){res.status(400).json({success:false,message:e.message});}});
