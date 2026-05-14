const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// ─── REGISTER ─────────────────────────────────────────────────────────────────
// Route:  POST /api/auth/register
// Access: Public (anyone can register)
router.post('/register', async (req, res) => {
  try {
    const { username, password, grade } = req.body;

    // 1. Make sure all fields are provided
    if (!username || !password || !grade) {
      return res.status(400).json({
        message: 'Please fill in username, password, and grade.'
      });
    }

    // 2. Username must be at least 3 characters
    if (username.trim().length < 3) {
      return res.status(400).json({
        message: 'Username must be at least 3 characters long.'
      });
    }

    // 3. Password must be at least 6 characters
    if (password.length < 6) {
      return res.status(400).json({
        message: 'Password must be at least 6 characters long.'
      });
    }

    // 4. Check if a user with this username already exists
    const existingUser = await User.findOne({ username: username.trim() });
    if (existingUser) {
      return res.status(400).json({
        message: 'This username is already taken. Please choose a different one.'
      });
    }

    // 5. Hash the password before saving (so it is never stored as plain text)
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 6. Create a new user and save to MongoDB
    const newUser = new User({
      username: username.trim(),
      password: hashedPassword,
      grade
    });

    await newUser.save();

    // 7. Create a JWT token so the user is logged in right after registering
    const token = jwt.sign(
      { userId: newUser._id },                      // payload (what we store in the token)
      process.env.JWT_SECRET || 'fallback_secret',  // secret key
      { expiresIn: '7d' }                           // token expires in 7 days
    );

    // 8. Send back the token and basic user info (NOT the password)
    return res.status(201).json({
      message: 'Account created successfully! Welcome aboard 🎉',
      token,
      user: {
        id: newUser._id,
        username: newUser.username,
        grade: newUser.grade
      }
    });

  } catch (error) {
    // Handle MongoDB duplicate key error (just in case the DB check above was bypassed)
    if (error.code === 11000) {
      return res.status(400).json({
        message: 'This username is already taken. Please choose a different one.'
      });
    }

    console.error('Register error:', error.message);
    return res.status(500).json({ message: 'Something went wrong. Please try again.' });
  }
});


// ─── LOGIN ────────────────────────────────────────────────────────────────────
// Route:  POST /api/auth/login
// Access: Public (anyone can log in)
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    // 1. Make sure username and password are provided
    if (!username || !password) {
      return res.status(400).json({
        message: 'Please enter your username and password.'
      });
    }

    // 2. Find the user by username
    const user = await User.findOne({ username: username.trim() });
    if (!user) {
      // We say "Invalid credentials" (not "user not found") to prevent guessing usernames
      return res.status(400).json({ message: 'Invalid username or password.' });
    }

    // 3. Compare the entered password with the hashed password in the database
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(400).json({ message: 'Invalid username or password.' });
    }

    // 4. Create a JWT token for the logged-in user
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET || 'fallback_secret',
      { expiresIn: '7d' }
    );

    // 5. Send back the token and basic user info (NOT the password)
    return res.status(200).json({
      message: 'Logged in successfully! 🚀',
      token,
      user: {
        id: user._id,
        username: user.username,
        grade: user.grade
      }
    });

  } catch (error) {
    console.error('Login error:', error.message);
    return res.status(500).json({ message: 'Something went wrong. Please try again.' });
  }
});


module.exports = router;
