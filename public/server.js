const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

const express = require('express');
const port = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/lilylane', { useNewUrlParser: true, useUnifiedTopology: true });
const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));

// Product schema and model
const ProductSchema = new mongoose.Schema({
  productName: String,
  productPrice: Number,
  productDescription: String,
  productImage: String
});

const Product = mongoose.model('Product', ProductSchema);

// Route to handle product addition
app.post('/api/products', async (req, res) => {
  const { productName, productPrice, productDescription, productImage } = req.body;

  try {
    const newProduct = new Product({
      productName,
      productPrice,
      productDescription,
      productImage
    });

    await newProduct.save();
    res.status(201).json({ message: 'Product added successfully' });
  } catch (error) {
    console.error('Error adding product:', error);
    res.status(500).json({ error: 'Failed to add product' });
  }
});

// Start server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

// server.js

const express = require('express');
const mongoose = require('mongoose');
const Product = require('./models/Product'); // Path to your Product model

const app = express();

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/your-database-name', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  useFindAndModify: false,
  useCreateIndex: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));

// Route to get all products
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Other middleware and routes can follow...

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
