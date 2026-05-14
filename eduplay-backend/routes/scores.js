const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Score = require('../models/Score');
const User = require('../models/User');

// ─── MIDDLEWARE ───────────────────────────────────────────────────────────────
// Simple middleware to extract the logged-in user from the JWT token (if provided)
const getUserFromToken = async (req, res, next) => {
  const authHeader = req.header('Authorization');
  
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
      req.user = await User.findById(decoded.userId);
    } catch (error) {
      console.log('Invalid token provided for score submission.');
    }
  }
  
  // Call next() whether the token was valid or not, so we can support Guest plays!
  next();
};

// ─── POST /api/score ──────────────────────────────────────────────────────────
// Route:  POST /api/score
// Access: Public (Guest) or Logged In (from token)
router.post('/score', getUserFromToken, async (req, res) => {
  try {
    let { username, score, grade } = req.body;

    // Link score with logged-in user if JWT is valid
    if (req.user) {
      username = req.user.username;
    } else if (!username) {
      // Default fallback if not logged in and frontend didn't send a name
      username = 'Guest';
    }

    if (score === undefined || !grade) {
      return res.status(400).json({ message: 'Score and grade are required.' });
    }

    const newScore = new Score({
      username,
      score,
      grade
    });

    await newScore.save();
    return res.status(201).json({ message: 'Score saved successfully!', score: newScore });

  } catch (error) {
    console.error('Save score error:', error.message);
    return res.status(500).json({ message: 'Failed to save score. Please try again.' });
  }
});

// ─── GET /api/leaderboard ─────────────────────────────────────────────────────
// Route:  GET /api/leaderboard
// Access: Public
router.get('/leaderboard', async (req, res) => {
  try {
    // Sort logic: { score: -1 } means descending order (highest score first)
    // .limit(10) ensures we only get the top 10
    const topScores = await Score.find().sort({ score: -1 }).limit(10);
    return res.status(200).json(topScores);
  } catch (error) {
    console.error('Fetch leaderboard error:', error.message);
    return res.status(500).json({ message: 'Failed to fetch leaderboard. Please try again.' });
  }
});

// ─── GET /api/stats/:username ─────────────────────────────────────────────────
// Route:  GET /api/stats/:username
// Access: Public
// Returns aggregated player stats for Galaxy Map & Progress Lab
router.get('/stats/:username', async (req, res) => {
  try {
    const { username } = req.params;
    const UserAnswer = require('../models/UserAnswer');

    // Get all scores for this user
    const scores = await Score.find({ username }).sort({ createdAt: -1 });
    const answers = await UserAnswer.find({ username });

    const totalXP = scores.reduce((sum, s) => sum + s.score, 0);
    const totalGames = scores.length;
    const bestScore = scores.length > 0 ? Math.max(...scores.map(s => s.score)) : 0;

    // Accuracy from answers
    const totalAnswers = answers.length;
    const correctAnswers = answers.filter(a => a.isCorrect).length;
    const accuracy = totalAnswers > 0 ? Math.round((correctAnswers / totalAnswers) * 100) : 0;

    // Weekly XP breakdown (last 7 days)
    const now = new Date();
    const weeklyXP = [];
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    for (let i = 6; i >= 0; i--) {
      const dayStart = new Date(now);
      dayStart.setDate(now.getDate() - i);
      dayStart.setHours(0, 0, 0, 0);
      const dayEnd = new Date(dayStart);
      dayEnd.setHours(23, 59, 59, 999);

      const dayScores = scores.filter(s => {
        const d = new Date(s.createdAt);
        return d >= dayStart && d <= dayEnd;
      });
      const dayXP = dayScores.reduce((sum, s) => sum + s.score, 0);
      weeklyXP.push({
        day: dayNames[dayStart.getDay()],
        xp: dayXP,
      });
    }

    // Level = totalXP / 1000
    const level = Math.floor(totalXP / 1000);

    return res.status(200).json({
      username,
      totalXP,
      level,
      totalGames,
      bestScore,
      accuracy,
      totalQuestions: totalAnswers,
      correctAnswers,
      weeklyXP,
    });
  } catch (error) {
    console.error('Fetch stats error:', error.message);
    return res.status(500).json({ message: 'Failed to fetch stats.' });
  }
});

module.exports = router;
