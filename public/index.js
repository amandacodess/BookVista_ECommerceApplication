const { MongoClient } = require('mongodb');

// Replace the following with your MongoDB connection string
const uri = 'mongodb://localhost:27017';
const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    console.log('Connected to MongoDB');

    const database = client.db('lilylane');
    const products = database.collection('products');

    // Example product details
    const productDetails = [
      { name: 'Rose Bouquet', price: 19.99, category: 'Flowers', stock: 50 },
      { name: 'Tulip Bouquet', price: 24.99, category: 'Flowers', stock: 30 },
      { name: 'Orchid Arrangement', price: 34.99, category: 'Flowers', stock: 20 },
    ];

    // Insert the product details into the collection
    const result = await products.insertMany(productDetails);
    console.log(`${result.insertedCount} products were inserted`);
  } finally {
    await client.close();
  }
}

run().catch(console.dir);
