// Import mongoose (helps us connect to MongoDB)
const mongoose = require('mongoose');

// Function to connect to MongoDB
const connectDB = async () => {
  try {
    // Connect using the URI from our config file
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected');
  } catch (err) {
    console.error('❌ MongoDB Connection Failed:', err.message);
    process.exit(1); // Exit app if DB fails
  }
};

// Export so server.js can use it
module.exports = connectDB;
