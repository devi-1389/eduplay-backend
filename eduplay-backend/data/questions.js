// ─────────────────────────────────────────────────────────────────────────────
// Sample Questions Data — Grades 1 to 5
// Each question has: question, options (4 choices), correctAnswer, grade, difficulty
// ─────────────────────────────────────────────────────────────────────────────

const questions = [

  // ══════════════════════════════
  //  GRADE 1
  // ══════════════════════════════

  // Addition
  {
    question: "What is 2 + 3?",
    options: ["4", "5", "6", "7"],
    correctAnswer: "5",
    grade: 1,
    difficulty: "easy"
  },
  {
    question: "What is 1 + 4?",
    options: ["3", "4", "5", "6"],
    correctAnswer: "5",
    grade: 1,
    difficulty: "easy"
  },
  {
    question: "What is 6 + 3?",
    options: ["7", "8", "9", "10"],
    correctAnswer: "9",
    grade: 1,
    difficulty: "easy"
  },
  {
    question: "What is 5 + 5?",
    options: ["8", "9", "10", "11"],
    correctAnswer: "10",
    grade: 1,
    difficulty: "medium"
  },
  {
    question: "What is 7 + 4?",
    options: ["9", "10", "11", "12"],
    correctAnswer: "11",
    grade: 1,
    difficulty: "medium"
  },

  // Comparison
  {
    question: "Which number is bigger: 5 or 3?",
    options: ["3", "5", "Both are equal", "Neither"],
    correctAnswer: "5",
    grade: 1,
    difficulty: "easy"
  },
  {
    question: "Which number is smaller: 8 or 12?",
    options: ["8", "12", "Both are equal", "Neither"],
    correctAnswer: "8",
    grade: 1,
    difficulty: "easy"
  },
  {
    question: "What comes after 9?",
    options: ["8", "9", "10", "11"],
    correctAnswer: "10",
    grade: 1,
    difficulty: "easy"
  },

  // Shapes
  {
    question: "How many sides does a triangle have?",
    options: ["2", "3", "4", "5"],
    correctAnswer: "3",
    grade: 1,
    difficulty: "easy"
  },
  {
    question: "How many corners does a square have?",
    options: ["2", "3", "4", "5"],
    correctAnswer: "4",
    grade: 1,
    difficulty: "easy"
  },
  {
    question: "Which shape has no corners?",
    options: ["Square", "Triangle", "Circle", "Rectangle"],
    correctAnswer: "Circle",
    grade: 1,
    difficulty: "easy"
  },
  {
    question: "How many sides does a rectangle have?",
    options: ["3", "4", "5", "6"],
    correctAnswer: "4",
    grade: 1,
    difficulty: "medium"
  },

  // ══════════════════════════════
  //  GRADE 2
  // ══════════════════════════════

  // Addition
  {
    question: "What is 15 + 23?",
    options: ["35", "37", "38", "40"],
    correctAnswer: "38",
    grade: 2,
    difficulty: "easy"
  },
  {
    question: "What is 34 + 27?",
    options: ["59", "61", "60", "58"],
    correctAnswer: "61",
    grade: 2,
    difficulty: "medium"
  },
  {
    question: "What is 48 + 36?",
    options: ["80", "82", "84", "86"],
    correctAnswer: "84",
    grade: 2,
    difficulty: "hard"
  },

  // Comparison
  {
    question: "Which is greater: 45 or 54?",
    options: ["45", "54", "Both equal", "Cannot tell"],
    correctAnswer: "54",
    grade: 2,
    difficulty: "easy"
  },
  {
    question: "What is the smallest 2-digit number?",
    options: ["1", "9", "10", "11"],
    correctAnswer: "10",
    grade: 2,
    difficulty: "easy"
  },

  // Shapes
  {
    question: "How many sides does a pentagon have?",
    options: ["4", "5", "6", "7"],
    correctAnswer: "5",
    grade: 2,
    difficulty: "easy"
  },
  {
    question: "A shape with 6 sides is called a?",
    options: ["Pentagon", "Hexagon", "Heptagon", "Octagon"],
    correctAnswer: "Hexagon",
    grade: 2,
    difficulty: "medium"
  },
  {
    question: "How many sides does an octagon have?",
    options: ["6", "7", "8", "9"],
    correctAnswer: "8",
    grade: 2,
    difficulty: "medium"
  },

  // Time
  {
    question: "How many minutes are in one hour?",
    options: ["30", "45", "60", "100"],
    correctAnswer: "60",
    grade: 2,
    difficulty: "easy"
  },
  {
    question: "How many hours are in one day?",
    options: ["12", "20", "24", "30"],
    correctAnswer: "24",
    grade: 2,
    difficulty: "easy"
  },
  {
    question: "How many seconds are in one minute?",
    options: ["30", "60", "100", "120"],
    correctAnswer: "60",
    grade: 2,
    difficulty: "easy"
  },
  {
    question: "If it is 3:00 PM now, what time will it be in 2 hours?",
    options: ["4:00 PM", "5:00 PM", "6:00 PM", "3:30 PM"],
    correctAnswer: "5:00 PM",
    grade: 2,
    difficulty: "medium"
  },

  // ══════════════════════════════
  //  GRADE 3
  // ══════════════════════════════

  // Multiplication
  {
    question: "What is 4 × 3?",
    options: ["10", "11", "12", "13"],
    correctAnswer: "12",
    grade: 3,
    difficulty: "easy"
  },
  {
    question: "What is 6 × 7?",
    options: ["40", "42", "44", "48"],
    correctAnswer: "42",
    grade: 3,
    difficulty: "easy"
  },
  {
    question: "What is 8 × 9?",
    options: ["63", "70", "72", "75"],
    correctAnswer: "72",
    grade: 3,
    difficulty: "medium"
  },
  {
    question: "What is 5 × 11?",
    options: ["50", "55", "60", "65"],
    correctAnswer: "55",
    grade: 3,
    difficulty: "medium"
  },
  {
    question: "What is 12 × 12?",
    options: ["120", "132", "144", "148"],
    correctAnswer: "144",
    grade: 3,
    difficulty: "hard"
  },

  // Roman Numerals
  {
    question: "What is the Roman numeral for 5?",
    options: ["I", "V", "X", "L"],
    correctAnswer: "V",
    grade: 3,
    difficulty: "easy"
  },
  {
    question: "What is the Roman numeral for 10?",
    options: ["V", "X", "L", "C"],
    correctAnswer: "X",
    grade: 3,
    difficulty: "easy"
  },
  {
    question: "What number does the Roman numeral XIV represent?",
    options: ["13", "14", "15", "16"],
    correctAnswer: "14",
    grade: 3,
    difficulty: "medium"
  },
  {
    question: "What number does the Roman numeral IX represent?",
    options: ["7", "8", "9", "11"],
    correctAnswer: "9",
    grade: 3,
    difficulty: "medium"
  },
  {
    question: "What is the Roman numeral for 50?",
    options: ["X", "V", "L", "C"],
    correctAnswer: "L",
    grade: 3,
    difficulty: "hard"
  },

  // Time
  {
    question: "How many days are in a week?",
    options: ["5", "6", "7", "8"],
    correctAnswer: "7",
    grade: 3,
    difficulty: "easy"
  },
  {
    question: "How many months are in a year?",
    options: ["10", "11", "12", "13"],
    correctAnswer: "12",
    grade: 3,
    difficulty: "easy"
  },
  {
    question: "How many days are in a leap year?",
    options: ["364", "365", "366", "367"],
    correctAnswer: "366",
    grade: 3,
    difficulty: "hard"
  },

  // ══════════════════════════════
  //  GRADE 4
  // ══════════════════════════════

  // Fractions
  {
    question: "What is 1/2 + 1/2?",
    options: ["1/4", "1/2", "1", "2"],
    correctAnswer: "1",
    grade: 4,
    difficulty: "easy"
  },
  {
    question: "What is 1/4 + 2/4?",
    options: ["1/4", "2/4", "3/4", "4/4"],
    correctAnswer: "3/4",
    grade: 4,
    difficulty: "easy"
  },
  {
    question: "Which fraction is larger: 2/3 or 3/4?",
    options: ["2/3", "3/4", "They are equal", "Cannot tell"],
    correctAnswer: "3/4",
    grade: 4,
    difficulty: "medium"
  },
  {
    question: "What is 3/5 of 25?",
    options: ["10", "12", "15", "20"],
    correctAnswer: "15",
    grade: 4,
    difficulty: "hard"
  },
  {
    question: "Which fraction is equivalent to 1/2?",
    options: ["2/3", "3/4", "2/4", "3/5"],
    correctAnswer: "2/4",
    grade: 4,
    difficulty: "medium"
  },

  // Multiplication
  {
    question: "What is 25 × 4?",
    options: ["80", "90", "100", "110"],
    correctAnswer: "100",
    grade: 4,
    difficulty: "easy"
  },
  {
    question: "What is 15 × 6?",
    options: ["80", "85", "90", "95"],
    correctAnswer: "90",
    grade: 4,
    difficulty: "medium"
  },
  {
    question: "What is 48 ÷ 6?",
    options: ["6", "7", "8", "9"],
    correctAnswer: "8",
    grade: 4,
    difficulty: "easy"
  },
  {
    question: "What is 144 ÷ 12?",
    options: ["10", "11", "12", "13"],
    correctAnswer: "12",
    grade: 4,
    difficulty: "medium"
  },

  // Roman Numerals
  {
    question: "What is the Roman numeral for 100?",
    options: ["L", "C", "D", "M"],
    correctAnswer: "C",
    grade: 4,
    difficulty: "medium"
  },
  {
    question: "What number does XL represent?",
    options: ["14", "35", "40", "45"],
    correctAnswer: "40",
    grade: 4,
    difficulty: "hard"
  },
  {
    question: "What is the Roman numeral for 500?",
    options: ["C", "D", "L", "M"],
    correctAnswer: "D",
    grade: 4,
    difficulty: "hard"
  },

  // ══════════════════════════════
  //  GRADE 5
  // ══════════════════════════════

  // Decimals
  {
    question: "What is 0.5 + 0.5?",
    options: ["0.5", "1.0", "1.5", "2.0"],
    correctAnswer: "1.0",
    grade: 5,
    difficulty: "easy"
  },
  {
    question: "What is 1.25 + 2.75?",
    options: ["3.5", "4.0", "4.25", "3.75"],
    correctAnswer: "4.0",
    grade: 5,
    difficulty: "easy"
  },
  {
    question: "What is 3.6 - 1.4?",
    options: ["1.8", "2.0", "2.2", "2.4"],
    correctAnswer: "2.2",
    grade: 5,
    difficulty: "medium"
  },
  {
    question: "What is 0.1 × 10?",
    options: ["0.1", "0.10", "1", "10"],
    correctAnswer: "1",
    grade: 5,
    difficulty: "medium"
  },
  {
    question: "What is 2.5 × 4?",
    options: ["8", "9", "10", "12"],
    correctAnswer: "10",
    grade: 5,
    difficulty: "medium"
  },
  {
    question: "What is 7.5 ÷ 2.5?",
    options: ["2", "3", "4", "5"],
    correctAnswer: "3",
    grade: 5,
    difficulty: "hard"
  },

  // Fractions
  {
    question: "What is 2/3 × 3/4?",
    options: ["1/2", "5/7", "6/12", "3/4"],
    correctAnswer: "1/2",
    grade: 5,
    difficulty: "hard"
  },
  {
    question: "What is 5/6 - 1/3?",
    options: ["1/2", "4/6", "1/3", "2/3"],
    correctAnswer: "1/2",
    grade: 5,
    difficulty: "hard"
  },

  // Roman Numerals
  {
    question: "What is the Roman numeral for 1000?",
    options: ["C", "D", "L", "M"],
    correctAnswer: "M",
    grade: 5,
    difficulty: "medium"
  },
  {
    question: "What number does MCMXCIX represent?",
    options: ["1899", "1999", "2000", "2099"],
    correctAnswer: "1999",
    grade: 5,
    difficulty: "hard"
  },
  {
    question: "What is XLII in decimal?",
    options: ["32", "42", "52", "62"],
    correctAnswer: "42",
    grade: 5,
    difficulty: "hard"
  },

  // Shapes (Grade 5)
  {
    question: "What is the area of a rectangle with length 8 and width 5?",
    options: ["13", "26", "35", "40"],
    correctAnswer: "40",
    grade: 5,
    difficulty: "medium"
  },
  {
    question: "What is the perimeter of a square with side 7?",
    options: ["14", "21", "28", "49"],
    correctAnswer: "28",
    grade: 5,
    difficulty: "medium"
  },
  {
    question: "How many faces does a cube have?",
    options: ["4", "5", "6", "8"],
    correctAnswer: "6",
    grade: 5,
    difficulty: "easy"
  }
];

module.exports = questions;
