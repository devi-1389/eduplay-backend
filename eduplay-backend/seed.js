// ─────────────────────────────────────────────────────────────────────────────
// SEED SCRIPT — Run this ONCE to insert all sample questions into MongoDB
//
// How to run:
//   node seed.js
//
// What it does:
//   1. Connects to your MongoDB database
//   2. Deletes all existing questions (to avoid duplicates)
//   3. Inserts all sample questions from data/questions.js
//   4. Disconnects and exits
// ─────────────────────────────────────────────────────────────────────────────

require('dotenv').config();           // Load MONGO_URI from .env file
const mongoose = require('mongoose');
const Question = require('./models/Question');
const questions = require('./data/questions');

async function seedDatabase() {
  try {
    // Step 1: Connect to MongoDB
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000
    });
    console.log('Connected to MongoDB!');

    // Step 2: Clear existing questions so we don't get duplicates
    console.log('Clearing existing questions...');
    await Question.deleteMany({});
    console.log('Existing questions cleared.');

    // Step 3: Insert all sample questions
    console.log(`Inserting ${questions.length} questions...`);
    await Question.insertMany(questions);
    console.log(`Successfully inserted ${questions.length} questions!`);

    // Step 4: Show a summary of what was inserted
    const grade1 = await Question.countDocuments({ grade: 1 });
    const grade2 = await Question.countDocuments({ grade: 2 });
    const grade3 = await Question.countDocuments({ grade: 3 });
    const grade4 = await Question.countDocuments({ grade: 4 });
    const grade5 = await Question.countDocuments({ grade: 5 });

    console.log('\n── Questions by Grade ──');
    console.log(`  Grade 1: ${grade1} questions`);
    console.log(`  Grade 2: ${grade2} questions`);
    console.log(`  Grade 3: ${grade3} questions`);
    console.log(`  Grade 4: ${grade4} questions`);
    console.log(`  Grade 5: ${grade5} questions`);
    console.log('\nDatabase seeded successfully! You can now start the server.');

  } catch (error) {
    console.error('Seeding failed:', error.message);
  } finally {
    // Step 5: Close the connection when done
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB.');
    process.exit(0);
  }
}

// Run the seed function
seedDatabase();
