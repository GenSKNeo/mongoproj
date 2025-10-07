// Load environment variables from config file
require('dotenv').config({ path: './config/config.env' });

// Import Express - our web server framework
const express = require('express');

// Import our database connection function
const connectDB = require('./config/db');

// Import our User model
const User = require('./models/User');

// Create an Express application
const app = express();

// Middleware to parse JSON data from requests
app.use(express.json());

// Connect to MongoDB database
connectDB();

// ROUTE 1: Homepage - Welcome message
app.get('/', (req, res) => {
    res.json({ 
        message: 'Welcome to our User API!',
        endpoints: {
            createUser: 'POST /api/users',
            getAllUsers: 'GET /api/users',
            updateUser: 'PUT /api/users/:name'
        }
    });
});

// ROUTE 2: Create a new user
app.post('/api/users', async (req, res) => {
    try {
        // Get data from request body
        const { name, email, password } = req.body;
        
        // Create new user using our User model
        const user = await User.create({
            name,
            email,
            password
        });
        
        // Send success response with the created user
        res.status(201).json({
            success: true,
            data: user
        });
        
    } catch (error) {
        // If something goes wrong, send error message
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
});

// ROUTE 3: Get all users
app.get('/api/users', async (req, res) => {
    try {
        // Find all users in the database
        const users = await User.find({});
        
        // Return the list of users
        res.status(200).json({
            success: true,
            count: users.length,
            data: users
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// ROUTE 4: Update a user by name
app.put('/api/users/:name', async (req, res) => {
    try {
        const userName = req.params.name;
        const newName = req.body.newName;
        
        // Find user by name and update it
        const user = await User.findOneAndUpdate(
            { name: userName },
            { name: newName },
            { new: true }
        );
        
        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }
        
        res.status(200).json({
            success: true,
            data: user
        });
        
    } catch (error) {
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
});

// Set the port number
const PORT = process.env.PORT || 5000;

// Start the server
app.listen(PORT, () => {
    console.log(`🚀 Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});