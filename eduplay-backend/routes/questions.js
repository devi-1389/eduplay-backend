const express = require('express');
const router = express.Router();
const Question = require('../models/Question');

// ─── GET /api/questions ───────────────────────────────────────────────────────
// Returns 5 random questions from MongoDB
//
// Optional filters (add to URL):
//   ?grade=1          → only Grade 1 questions
//   ?difficulty=easy  → only easy questions
//   ?grade=3&difficulty=medium → Grade 3 + medium difficulty
// ─────────────────────────────────────────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    // Build a filter object based on query parameters
    const filter = {};

    if (req.query.grade) {
      filter.grade = Number(req.query.grade); // Convert "1" string to number 1
    }

    if (req.query.difficulty) {
      filter.difficulty = req.query.difficulty; // "easy", "medium", or "hard"
    }

    // Count how many questions match the filter
    const totalMatching = await Question.countDocuments(filter);

    if (totalMatching === 0) {
      return res.status(404).json({
        message: 'No questions found for the given filters. Try a different grade or difficulty.'
      });
    }

    // Get 5 random questions using MongoDB's $sample aggregation
    // $match filters, $sample picks random documents
    const questions = await Question.aggregate([
      { $match: filter },          // Apply grade/difficulty filters
      { $sample: { size: 5 } }     // Pick 5 random questions
    ]);

    return res.status(200).json({
      total: totalMatching,        // Total questions available for this filter
      count: questions.length,     // How many we are returning (max 5)
      questions
    });

  } catch (error) {
    console.error('Error fetching questions:', error.message);
    return res.status(500).json({ message: 'Something went wrong. Please try again.' });
  }
});

module.exports = router;
