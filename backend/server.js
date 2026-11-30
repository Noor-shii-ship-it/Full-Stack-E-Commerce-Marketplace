const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('ShopEase Backend is Running!');
});

app.get('/api/test', (req, res) => {
  res.json({
    success: true,
    message: 'ShopEase API is working successfully!'
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`ShopEase server running at http://localhost:${PORT}`);
});