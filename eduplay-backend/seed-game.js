// ─────────────────────────────────────────────────────────────────────────────
// SEED SCRIPT — Add Game Questions to MongoDB
//
// How to run:
//   node seed-game.js
//
// What it does:
//   1. Connects to your MongoDB database
//   2. Converts game questions from QuestionBank.js format to backend format
//   3. Inserts all game questions into MongoDB
//   4. Disconnects and exits
// ─────────────────────────────────────────────────────────────────────────────

require('dotenv').config();           // Load MONGO_URI from .env file
const mongoose = require('mongoose');
const Question = require('./models/Question');

// Import the QuestionBank from the game
const QuestionBank = {
    // Grade 1: Basic addition & subtraction (single digit)
    1: {
        easy: [
            { q: "What is 2 + 3?", options: ["4", "5", "6", "3"], correct: 1, explanation: "2 + 3 = 5" },
            { q: "What is 5 - 1?", options: ["3", "5", "4", "6"], correct: 2, explanation: "5 - 1 = 4" },
            { q: "What is 1 + 4?", options: ["5", "6", "3", "4"], correct: 0, explanation: "1 + 4 = 5" },
            { q: "What is 6 - 2?", options: ["3", "5", "4", "2"], correct: 2, explanation: "6 - 2 = 4" },
            { q: "What is 3 + 3?", options: ["5", "7", "6", "4"], correct: 2, explanation: "3 + 3 = 6" },
            { q: "What is 7 - 3?", options: ["5", "3", "4", "2"], correct: 2, explanation: "7 - 3 = 4" },
            { q: "What is 4 + 2?", options: ["7", "5", "8", "6"], correct: 3, explanation: "4 + 2 = 6" },
            { q: "What is 8 - 5?", options: ["4", "3", "2", "5"], correct: 1, explanation: "8 - 5 = 3" },
            { q: "What is 2 + 5?", options: ["8", "6", "7", "9"], correct: 2, explanation: "2 + 5 = 7" },
            { q: "What is 9 - 4?", options: ["6", "4", "5", "3"], correct: 2, explanation: "9 - 4 = 5" }
        ],
        medium: [
            { q: "What is 6 + 4?", options: ["9", "10", "11", "8"], correct: 1, explanation: "6 + 4 = 10" },
            { q: "What is 9 - 5?", options: ["3", "5", "4", "6"], correct: 2, explanation: "9 - 5 = 4" },
            { q: "What is 7 + 3?", options: ["11", "9", "10", "8"], correct: 2, explanation: "7 + 3 = 10" },
            { q: "What is 8 + 2?", options: ["10", "9", "11", "12"], correct: 0, explanation: "8 + 2 = 10" },
            { q: "What is 5 + 5?", options: ["11", "9", "8", "10"], correct: 3, explanation: "5 + 5 = 10" },
            { q: "What is 10 - 3?", options: ["8", "6", "7", "5"], correct: 2, explanation: "10 - 3 = 7" },
            { q: "What is 4 + 5?", options: ["10", "8", "9", "7"], correct: 2, explanation: "4 + 5 = 9" },
            { q: "What is 10 - 6?", options: ["5", "4", "3", "6"], correct: 1, explanation: "10 - 6 = 4" },
            { q: "What is 3 + 6?", options: ["8", "10", "7", "9"], correct: 3, explanation: "3 + 6 = 9" },
            { q: "What is 9 - 7?", options: ["3", "1", "2", "4"], correct: 2, explanation: "9 - 7 = 2" }
        ],
        hard: [
            { q: "What is 8 + 7?", options: ["14", "16", "15", "13"], correct: 2, explanation: "8 + 7 = 15" },
            { q: "What is 15 - 9?", options: ["7", "5", "6", "8"], correct: 2, explanation: "15 - 9 = 6" },
            { q: "What is 9 + 6?", options: ["16", "14", "15", "13"], correct: 2, explanation: "9 + 6 = 15" },
            { q: "What is 13 - 7?", options: ["5", "7", "6", "8"], correct: 2, explanation: "13 - 7 = 6" },
            { q: "What is 7 + 8?", options: ["14", "16", "13", "15"], correct: 3, explanation: "7 + 8 = 15" },
            { q: "What is 16 - 8?", options: ["9", "7", "8", "6"], correct: 2, explanation: "16 - 8 = 8" },
            { q: "What is 6 + 9?", options: ["14", "15", "16", "13"], correct: 1, explanation: "6 + 9 = 15" },
            { q: "What is 14 - 6?", options: ["9", "7", "8", "6"], correct: 2, explanation: "14 - 6 = 8" },
            { q: "What is 9 + 9?", options: ["17", "19", "18", "16"], correct: 2, explanation: "9 + 9 = 18" },
            { q: "What is 17 - 8?", options: ["8", "10", "9", "11"], correct: 2, explanation: "17 - 8 = 9" }
        ]
    },

    // Grade 2: Two-digit addition & subtraction
    2: {
        easy: [
            { q: "What is 12 + 5?", options: ["16", "18", "17", "15"], correct: 2, explanation: "12 + 5 = 17" },
            { q: "What is 20 - 8?", options: ["11", "13", "12", "14"], correct: 2, explanation: "20 - 8 = 12" },
            { q: "What is 15 + 4?", options: ["20", "18", "19", "21"], correct: 2, explanation: "15 + 4 = 19" },
            { q: "What is 18 - 6?", options: ["13", "11", "12", "14"], correct: 2, explanation: "18 - 6 = 12" },
            { q: "What is 11 + 9?", options: ["19", "21", "20", "18"], correct: 2, explanation: "11 + 9 = 20" },
            { q: "What is 25 - 5?", options: ["21", "19", "20", "18"], correct: 2, explanation: "25 - 5 = 20" },
            { q: "What is 14 + 6?", options: ["21", "19", "20", "18"], correct: 2, explanation: "14 + 6 = 20" },
            { q: "What is 30 - 10?", options: ["25", "15", "20", "10"], correct: 2, explanation: "30 - 10 = 20" },
            { q: "What is 22 + 3?", options: ["24", "26", "25", "23"], correct: 2, explanation: "22 + 3 = 25" },
            { q: "What is 19 - 7?", options: ["11", "13", "12", "10"], correct: 2, explanation: "19 - 7 = 12" }
        ],
        medium: [
            { q: "What is 34 + 18?", options: ["51", "53", "52", "50"], correct: 2, explanation: "34 + 18 = 52" },
            { q: "What is 45 - 17?", options: ["27", "29", "28", "30"], correct: 2, explanation: "45 - 17 = 28" },
            { q: "What is 27 + 35?", options: ["61", "63", "62", "64"], correct: 2, explanation: "27 + 35 = 62" },
            { q: "What is 60 - 24?", options: ["35", "34", "36", "38"], correct: 2, explanation: "60 - 24 = 36" },
            { q: "What is 48 + 13?", options: ["60", "62", "61", "59"], correct: 2, explanation: "48 + 13 = 61" },
            { q: "What is 53 - 28?", options: ["24", "26", "25", "27"], correct: 2, explanation: "53 - 28 = 25" },
            { q: "What is 39 + 22?", options: ["60", "62", "61", "59"], correct: 2, explanation: "39 + 22 = 61" },
            { q: "What is 71 - 34?", options: ["36", "38", "37", "39"], correct: 2, explanation: "71 - 34 = 37" },
            { q: "What is 56 + 27?", options: ["82", "84", "83", "81"], correct: 2, explanation: "56 + 27 = 83" },
            { q: "What is 80 - 45?", options: ["34", "36", "35", "33"], correct: 2, explanation: "80 - 45 = 35" }
        ],
        hard: [
            { q: "What is 67 + 48?", options: ["114", "116", "115", "113"], correct: 2, explanation: "67 + 48 = 115" },
            { q: "What is 100 - 37?", options: ["62", "64", "63", "65"], correct: 2, explanation: "100 - 37 = 63" },
            { q: "What is 89 + 56?", options: ["144", "146", "145", "143"], correct: 2, explanation: "89 + 56 = 145" },
            { q: "What is 134 - 68?", options: ["65", "67", "66", "64"], correct: 2, explanation: "134 - 68 = 66" },
            { q: "What is 75 + 88?", options: ["162", "164", "163", "161"], correct: 2, explanation: "75 + 88 = 163" },
            { q: "What is 150 - 73?", options: ["76", "78", "77", "79"], correct: 2, explanation: "150 - 73 = 77" },
            { q: "What is 96 + 47?", options: ["142", "144", "143", "141"], correct: 2, explanation: "96 + 47 = 143" },
            { q: "What is 200 - 85?", options: ["114", "116", "115", "113"], correct: 2, explanation: "200 - 85 = 115" },
            { q: "What is 78 + 64?", options: ["141", "143", "142", "140"], correct: 2, explanation: "78 + 64 = 142" },
            { q: "What is 165 - 89?", options: ["75", "77", "76", "78"], correct: 2, explanation: "165 - 89 = 76" }
        ]
    },

    // Grade 3: Multiplication & division basics
    3: {
        easy: [
            { q: "What is 3 × 4?", options: ["10", "14", "12", "11"], correct: 2, explanation: "3 × 4 = 12" },
            { q: "What is 5 × 2?", options: ["12", "8", "10", "7"], correct: 2, explanation: "5 × 2 = 10" },
            { q: "What is 12 ÷ 3?", options: ["3", "5", "4", "6"], correct: 2, explanation: "12 ÷ 3 = 4" },
            { q: "What is 6 × 3?", options: ["15", "21", "18", "12"], correct: 2, explanation: "6 × 3 = 18" },
            { q: "What is 20 ÷ 4?", options: ["6", "4", "5", "3"], correct: 2, explanation: "20 ÷ 4 = 5" },
            { q: "What is 7 × 2?", options: ["12", "16", "14", "10"], correct: 2, explanation: "7 × 2 = 14" },
            { q: "What is 15 ÷ 5?", options: ["4", "2", "3", "5"], correct: 2, explanation: "15 ÷ 5 = 3" },
            { q: "What is 4 × 5?", options: ["25", "15", "20", "18"], correct: 2, explanation: "4 × 5 = 20" },
            { q: "What is 18 ÷ 6?", options: ["4", "2", "3", "6"], correct: 2, explanation: "18 ÷ 6 = 3" },
            { q: "What is 8 × 3?", options: ["21", "27", "24", "18"], correct: 2, explanation: "8 × 3 = 24" }
        ],
        medium: [
            { q: "What is 7 × 6?", options: ["40", "44", "42", "48"], correct: 2, explanation: "7 × 6 = 42" },
            { q: "What is 56 ÷ 8?", options: ["6", "8", "7", "9"], correct: 2, explanation: "56 ÷ 8 = 7" },
            { q: "What is 9 × 8?", options: ["64", "81", "72", "63"], correct: 2, explanation: "9 × 8 = 72" },
            { q: "What is 63 ÷ 7?", options: ["8", "7", "9", "6"], correct: 2, explanation: "63 ÷ 7 = 9" },
            { q: "What is 8 × 7?", options: ["54", "48", "56", "63"], correct: 2, explanation: "8 × 7 = 56" },
            { q: "What is 45 ÷ 9?", options: ["6", "4", "5", "7"], correct: 2, explanation: "45 ÷ 9 = 5" },
            { q: "What is 6 × 9?", options: ["48", "56", "54", "45"], correct: 2, explanation: "6 × 9 = 54" },
            { q: "What is 72 ÷ 8?", options: ["8", "7", "9", "6"], correct: 2, explanation: "72 ÷ 8 = 9" },
            { q: "What is 11 × 4?", options: ["40", "48", "44", "36"], correct: 2, explanation: "11 × 4 = 44" },
            { q: "What is 81 ÷ 9?", options: ["8", "7", "9", "6"], correct: 2, explanation: "81 ÷ 9 = 9" }
        ],
        hard: [
            { q: "What is 12 × 7?", options: ["77", "91", "84", "72"], correct: 2, explanation: "12 × 7 = 84" },
            { q: "What is 96 ÷ 8?", options: ["11", "14", "12", "10"], correct: 2, explanation: "96 ÷ 8 = 12" },
            { q: "What is 15 × 6?", options: ["80", "100", "90", "75"], correct: 2, explanation: "15 × 6 = 90" },
            { q: "What is 108 ÷ 12?", options: ["8", "10", "9", "11"], correct: 2, explanation: "108 ÷ 12 = 9" },
            { q: "What is 13 × 8?", options: ["96", "112", "104", "88"], correct: 2, explanation: "13 × 8 = 104" },
            { q: "What is 144 ÷ 12?", options: ["11", "14", "12", "10"], correct: 2, explanation: "144 ÷ 12 = 12" },
            { q: "What is 14 × 9?", options: ["112", "135", "126", "108"], correct: 2, explanation: "14 × 9 = 126" },
            { q: "What is 132 ÷ 11?", options: ["11", "14", "12", "13"], correct: 2, explanation: "132 ÷ 11 = 12" },
            { q: "What is 16 × 7?", options: ["105", "119", "112", "98"], correct: 2, explanation: "16 × 7 = 112" },
            { q: "What is 156 ÷ 12?", options: ["12", "14", "13", "11"], correct: 2, explanation: "156 ÷ 12 = 13" }
        ]
    },

    // Grade 4: Fractions, mixed operations
    4: {
        easy: [
            { q: "What is ½ of 10?", options: ["4", "6", "5", "3"], correct: 2, explanation: "½ of 10 = 5" },
            { q: "What is ¼ of 20?", options: ["4", "10", "5", "8"], correct: 2, explanation: "¼ of 20 = 5" },
            { q: "What is 3 × 15?", options: ["35", "50", "45", "40"], correct: 2, explanation: "3 × 15 = 45" },
            { q: "What is 100 ÷ 5?", options: ["25", "15", "20", "10"], correct: 2, explanation: "100 ÷ 5 = 20" },
            { q: "What is ½ + ½?", options: ["½", "2", "1", "1½"], correct: 2, explanation: "½ + ½ = 1" },
            { q: "What is ¾ of 8?", options: ["4", "5", "6", "3"], correct: 2, explanation: "¾ of 8 = 6" },
            { q: "What is 25 × 4?", options: ["75", "125", "100", "80"], correct: 2, explanation: "25 × 4 = 100" },
            { q: "What is 60 ÷ 12?", options: ["4", "6", "5", "3"], correct: 2, explanation: "60 ÷ 12 = 5" },
            { q: "What is ⅓ of 12?", options: ["3", "6", "4", "2"], correct: 2, explanation: "⅓ of 12 = 4" },
            { q: "What is 8 × 12?", options: ["84", "108", "96", "88"], correct: 2, explanation: "8 × 12 = 96" }
        ],
        medium: [
            { q: "What is ⅗ of 25?", options: ["12", "20", "15", "10"], correct: 2, explanation: "⅗ of 25 = 15" },
            { q: "What is 14 × 13?", options: ["172", "192", "182", "162"], correct: 2, explanation: "14 × 13 = 182" },
            { q: "What is 225 ÷ 15?", options: ["12", "20", "15", "18"], correct: 2, explanation: "225 ÷ 15 = 15" },
            { q: "What is ¼ + ½?", options: ["½", "1", "¾", "⅓"], correct: 2, explanation: "¼ + ½ = ¾" },
            { q: "What is 17 × 8?", options: ["126", "144", "136", "128"], correct: 2, explanation: "17 × 8 = 136" },
            { q: "What is 360 ÷ 12?", options: ["25", "35", "30", "28"], correct: 2, explanation: "360 ÷ 12 = 30" },
            { q: "What is ⅔ of 18?", options: ["9", "15", "12", "6"], correct: 2, explanation: "⅔ of 18 = 12" },
            { q: "What is 23 × 7?", options: ["151", "171", "161", "141"], correct: 2, explanation: "23 × 7 = 161" },
            { q: "What is ⅞ of 24?", options: ["18", "24", "21", "15"], correct: 2, explanation: "⅞ of 24 = 21" },
            { q: "What is 196 ÷ 14?", options: ["12", "16", "14", "18"], correct: 2, explanation: "196 ÷ 14 = 14" }
        ],
        hard: [
            { q: "What is ⅝ of 48?", options: ["24", "36", "30", "28"], correct: 2, explanation: "⅝ of 48 = 30" },
            { q: "What is 24 × 16?", options: ["374", "394", "384", "364"], correct: 2, explanation: "24 × 16 = 384" },
            { q: "What is 529 ÷ 23?", options: ["21", "25", "23", "27"], correct: 2, explanation: "529 ÷ 23 = 23" },
            { q: "⅓ + ¼ = ?", options: ["½", "⁷⁄₁₂", "⁷⁄₁₂", "²⁄₇"], correct: 2, explanation: "⅓ + ¼ = 4/12 + 3/12 = 7/12" },
            { q: "What is 35 × 18?", options: ["620", "640", "630", "610"], correct: 2, explanation: "35 × 18 = 630" },
            { q: "What is 784 ÷ 28?", options: ["26", "30", "28", "24"], correct: 2, explanation: "784 ÷ 28 = 28" },
            { q: "What is ⅚ of 42?", options: ["30", "40", "35", "25"], correct: 2, explanation: "⅚ of 42 = 35" },
            { q: "What is 47 × 23?", options: ["1071", "1091", "1081", "1061"], correct: 2, explanation: "47 × 23 = 1081" },
            { q: "What is ⅞ - ¼?", options: ["½", "¾", "⅝", "⅜"], correct: 2, explanation: "⅞ - ¼ = 7/8 - 2/8 = 5/8" },
            { q: "What is 936 ÷ 36?", options: ["24", "28", "26", "22"], correct: 2, explanation: "936 ÷ 36 = 26" }
        ]
    },

    // Grade 5: Decimals, percentages, order of operations
    5: {
        easy: [
            { q: "What is 0.5 + 0.3?", options: ["0.7", "0.9", "0.8", "1.0"], correct: 2, explanation: "0.5 + 0.3 = 0.8" },
            { q: "What is 10% of 50?", options: ["10", "4", "5", "15"], correct: 2, explanation: "10% of 50 = 5" },
            { q: "What is 2.5 × 4?", options: ["8", "12", "10", "9"], correct: 2, explanation: "2.5 × 4 = 10" },
            { q: "What is 50% of 80?", options: ["45", "35", "40", "50"], correct: 2, explanation: "50% of 80 = 40" },
            { q: "What is 1.2 + 3.8?", options: ["4", "6", "5", "4.5"], correct: 2, explanation: "1.2 + 3.8 = 5.0" },
            { q: "What is 25% of 40?", options: ["8", "12", "10", "15"], correct: 2, explanation: "25% of 40 = 10" },
            { q: "What is 6.5 - 2.3?", options: ["3.2", "5.2", "4.2", "3.8"], correct: 2, explanation: "6.5 - 2.3 = 4.2" },
            { q: "What is 3 + 4 × 2?", options: ["14", "10", "11", "12"], correct: 2, explanation: "Order of operations: 4×2=8, then 3+8=11" },
            { q: "What is 75% of 20?", options: ["12", "18", "15", "10"], correct: 2, explanation: "75% of 20 = 15" },
            { q: "What is 0.6 × 5?", options: ["2", "4", "3", "3.5"], correct: 2, explanation: "0.6 × 5 = 3.0" }
        ],
        medium: [
            { q: "What is (8 + 4) × 3?", options: ["30", "42", "36", "24"], correct: 2, explanation: "(8+4)=12, then 12×3=36" },
            { q: "What is 15% of 120?", options: ["15", "20", "18", "24"], correct: 2, explanation: "15% of 120 = 18" },
            { q: "What is 3.14 × 2?", options: ["5.28", "7.28", "6.28", "6.14"], correct: 2, explanation: "3.14 × 2 = 6.28" },
            { q: "What is 2³?", options: ["6", "12", "8", "9"], correct: 2, explanation: "2³ = 2×2×2 = 8" },
            { q: "What is 40% of 75?", options: ["25", "35", "30", "20"], correct: 2, explanation: "40% of 75 = 30" },
            { q: "What is 12.5 ÷ 2.5?", options: ["4", "6", "5", "3"], correct: 2, explanation: "12.5 ÷ 2.5 = 5" },
            { q: "What is 5² - 3²?", options: ["12", "20", "16", "14"], correct: 2, explanation: "25 - 9 = 16" },
            { q: "What is 0.125 × 8?", options: ["0.5", "1.5", "1", "2"], correct: 2, explanation: "0.125 × 8 = 1" },
            { q: "What is 60% of 45?", options: ["24", "30", "27", "36"], correct: 2, explanation: "60% of 45 = 27" },
            { q: "What is (15 - 3) ÷ 4?", options: ["4", "2", "3", "5"], correct: 2, explanation: "(15-3)=12, then 12÷4=3" }
        ],
        hard: [
            { q: "What is 3⁴?", options: ["64", "27", "81", "72"], correct: 2, explanation: "3⁴ = 3×3×3×3 = 81" },
            { q: "What is 35% of 260?", options: ["81", "101", "91", "71"], correct: 2, explanation: "35% of 260 = 91" },
            { q: "What is √144?", options: ["11", "14", "12", "13"], correct: 2, explanation: "√144 = 12" },
            { q: "What is 4.8 × 2.5?", options: ["10", "14", "12", "11"], correct: 2, explanation: "4.8 × 2.5 = 12" },
            { q: "What is (6² + 8²)?", options: ["90", "110", "100", "80"], correct: 2, explanation: "36 + 64 = 100" },
            { q: "What is 12.6 ÷ 0.3?", options: ["32", "52", "42", "36"], correct: 2, explanation: "12.6 ÷ 0.3 = 42" },
            { q: "What is 2⁵?", options: ["16", "64", "32", "24"], correct: 2, explanation: "2⁵ = 32" },
            { q: "What is 7.2 × 1.5?", options: ["9.8", "11.8", "10.8", "8.8"], correct: 2, explanation: "7.2 × 1.5 = 10.8" },
            { q: "What is 45% of 180?", options: ["71", "91", "81", "61"], correct: 2, explanation: "45% of 180 = 81" },
            { q: "Solve: 4 × (3 + 5) - 10", options: ["12", "32", "22", "18"], correct: 2, explanation: "4×8=32, 32-10=22" }
        ]
    }
};

function convertQuestionBankToBackendFormat() {
  const questions = [];

  for (let grade = 1; grade <= 5; grade++) {
    for (const difficulty of ['easy', 'medium', 'hard']) {
      if (QuestionBank[grade] && QuestionBank[grade][difficulty]) {
        QuestionBank[grade][difficulty].forEach(q => {
          questions.push({
            question: q.q,
            options: q.options,
            correctAnswer: q.options[q.correct],
            grade: grade,
            difficulty: difficulty
          });
        });
      }
    }
  }

  return questions;
}

async function seedGameDatabase() {
  try {
    // Step 1: Connect to MongoDB
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000
    });
    console.log('Connected to MongoDB!');

    // Step 2: Convert and prepare questions
    const gameQuestions = convertQuestionBankToBackendFormat();
    console.log(`Converted ${gameQuestions.length} game questions to backend format.`);

    // Step 3: Insert all game questions (append to existing)
    console.log(`Inserting ${gameQuestions.length} game questions...`);
    await Question.insertMany(gameQuestions);
    console.log(`Successfully inserted ${gameQuestions.length} game questions!`);

    // Step 4: Show a summary of what was inserted
    const totalQuestions = await Question.countDocuments({});
    const grade1 = await Question.countDocuments({ grade: 1 });
    const grade2 = await Question.countDocuments({ grade: 2 });
    const grade3 = await Question.countDocuments({ grade: 3 });
    const grade4 = await Question.countDocuments({ grade: 4 });
    const grade5 = await Question.countDocuments({ grade: 5 });

    console.log('\n── Total Questions in Database ──');
    console.log(`Total: ${totalQuestions}`);
    console.log(`  Grade 1: ${grade1} questions`);
    console.log(`  Grade 2: ${grade2} questions`);
    console.log(`  Grade 3: ${grade3} questions`);
    console.log(`  Grade 4: ${grade4} questions`);
    console.log(`  Grade 5: ${grade5} questions`);
    console.log('\nGame questions seeded successfully! You can now start the server.');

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
seedGameDatabase();