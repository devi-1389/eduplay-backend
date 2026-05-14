const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const UserAnswer = require('../models/UserAnswer');
const User = require('../models/User');

// ─── MIDDLEWARE ───────────────────────────────────────────────────────────────
// Simple middleware to extract the logged-in user from the JWT token
const getUserFromToken = async (req, res, next) => {
  const authHeader = req.header('Authorization');

  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
      req.user = await User.findById(decoded.userId);
    } catch (error) {
      console.log('Invalid token provided for answer submission.');
    }
  }

  next();
};

// ─── POST /api/answers ──────────────────────────────────────────────────────────
// Route:  POST /api/answers
// Access: Public (Guest) or Logged In (from token)
// Body: { username, questionId, selectedAnswer, isCorrect, grade }
router.post('/answers', getUserFromToken, async (req, res) => {
  try {
    let { username, questionId, selectedAnswer, isCorrect, grade } = req.body;

    // Link answer with logged-in user if JWT is valid
    if (req.user) {
      username = req.user.username;
    } else if (!username) {
      // Default fallback if not logged in and frontend didn't send a name
      username = 'Guest';
    }

    if (!questionId || !selectedAnswer || isCorrect === undefined || !grade) {
      return res.status(400).json({ message: 'questionId, selectedAnswer, isCorrect, and grade are required.' });
    }

    const newAnswer = new UserAnswer({
      username,
      questionId,
      selectedAnswer,
      isCorrect,
      grade
    });

    await newAnswer.save();
    return res.status(201).json({ message: 'Answer saved successfully!', answer: newAnswer });

  } catch (error) {
    console.error('Save answer error:', error.message);
    return res.status(500).json({ message: 'Failed to save answer. Please try again.' });
  }
});

// ─── GET /api/answers/:username ─────────────────────────────────────────────────────
// Route:  GET /api/answers/:username
// Access: Public
// Get all answers for a specific user
router.get('/answers/:username', async (req, res) => {
  try {
    const { username } = req.params;
    const answers = await UserAnswer.find({ username }).populate('questionId').sort({ createdAt: -1 });
    return res.status(200).json(answers);
  } catch (error) {
    console.error('Fetch answers error:', error.message);
    return res.status(500).json({ message: 'Failed to fetch answers. Please try again.' });
  }
});

module.exports = router;