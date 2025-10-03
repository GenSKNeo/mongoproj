// Load environment variables (from config.env)
const dotenv = require('dotenv');
dotenv.config({ path: './config/config.env' });

// Import express
const express = require('express');
const app = express();

// Import our DB connection
const connectDB = require('./config/db');

// Connect to MongoDB
connectDB();

// Middleware: Parse JSON from requests
app.use(express.json());

// Basic test route
app.get('/', (req, res) => {
  res.send('Hello from Express + MongoDB 🚀');
});

// Start server on the port from config.env
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
