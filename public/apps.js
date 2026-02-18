const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();

app.use(bodyParser.json());
app.use(cors());

// Example admin credentials (normally, these would be stored securely)
const adminEmail = 'amandayoung0907@gmail.com';
const adminPassword = 'amanda0907';

// POST endpoint for handling login
app.post('/login', (req, res) => {
    const { email, password } = req.body;

    // Check if email and password match the admin credentials
    if (email === adminEmail && password === adminPassword) {
        // Successful login
        res.json({ message: 'Login successful!' });
    } else {
        // Failed login
        res.status(401).json({ error: 'Login failed. Invalid credentials.' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
