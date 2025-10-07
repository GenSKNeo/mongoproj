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

const User = require('./models/User');

// CREATE user
app.post('/users', async (req, res) => {
  try {
    const newUser = await User.create(req.body);
    res.json(newUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ all users
app.get('/users', async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// UPDATE user by ID
app.put('/users/:id', async (req, res) => {
  try {
    const updated = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE user by ID
app.delete('/users/:id', async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start server on the port from config.env
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
