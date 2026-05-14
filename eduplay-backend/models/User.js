const mongoose = require('mongoose');

// This defines the shape of a User document stored in MongoDB
const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, 'Username is required'],
      unique: true,          // No two users can have the same username
      trim: true,            // Removes extra spaces around the username
      lowercase: true,       // Stores username in lowercase so "John" and "john" are the same
      minlength: [3, 'Username must be at least 3 characters']
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters']
      // NOTE: Password is stored as a hashed value (not plain text) — see auth.js
    },
    grade: {
      type: String,
      required: [true, 'Grade is required']
    }
  },
  {
    timestamps: true // Automatically adds createdAt and updatedAt fields
  }
);

module.exports = mongoose.model('User', userSchema);
