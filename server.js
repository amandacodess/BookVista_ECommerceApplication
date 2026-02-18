// server.js

const express = require('express');
const bodyParser = require('body-parser');
const MongoClient = require('mongodb').MongoClient;
const app = express();
const port = 3000;
const mongoUrl = 'mongodb://localhost:27017';
const dbName = 'lilylane';

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

let db;

MongoClient.connect(mongoUrl, { useNewUrlParser: true, useUnifiedTopology: true }, (err, client) => {
  if (err) return console.log(err);
  db = client.db(dbName);
  console.log(`Connected to MongoDB: ${dbName}`);
});

// Register a new user
app.post('/register', (req, res) => {
  const userData = req.body;
  db.collection('users').insertOne(userData, (err, result) => {
    if (err) return console.log(err);
    console.log(`New user registered: ${result.insertedId}`);
    res.redirect('/login.html'); // Redirect to login page after registration
  });
});

// Login route
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  db.collection('users').findOne({ username, password }, (err, user) => {
    if (err) return console.log(err);
    if (user) {
      if (user.role === 'admin') {
        res.json({ success: true, message: 'admin' }); // Indicate that the user is an admin
      } else {
        res.json({ success: true, message: 'user' }); // Indicate successful login
      }
    } else {
      res.json({ success: false, message: 'new user' }); // Indicate that the user needs to register
    }
  });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
