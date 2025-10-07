const mongoose = require('mongoose');

// Define the schema (blueprint) for User
const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true // Every user must have a name
  },
  email: {
    type: String,
    required: true,
    unique: true // Emails must be unique
  },
  age: {
    type: Number,
    default: 18 // If no age given, default = 18
  }
});

// Export the model (so we can use it in routes)
module.exports = mongoose.model('User', UserSchema);
