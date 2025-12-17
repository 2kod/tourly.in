const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true // No two users can have the same email
  },
  password: {
    type: String,
    required: true
  }
}, {
  timestamps: true // Adds "createdAt" and "updatedAt" fields automatically
});

// This line creates the model
const User = mongoose.model('User', userSchema);

// This line exports it. You are probably missing this!
module.exports = User;