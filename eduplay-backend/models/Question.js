const mongoose = require('mongoose');

// This defines the shape of a Question document in MongoDB
const questionSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true  // Every question must have a question text
    },
    options: {
      type: [String],   // An array of 4 answer choices
      required: true,
      validate: {
        validator: (arr) => arr.length === 4,
        message: 'Each question must have exactly 4 options'
      }
    },
    correctAnswer: {
      type: String,
      required: true  // Must match one of the options exactly
    },
    grade: {
      type: Number,
      required: true,
      min: 1,
      max: 5           // Grades 1 through 5
    },
    difficulty: {
      type: String,
      required: true,
      enum: ['easy', 'medium', 'hard']  // Only these values are allowed
    }
  },
  {
    timestamps: true   // Adds createdAt and updatedAt automatically
  }
);

module.exports = mongoose.model('Question', questionSchema);
