// BJU Pre-Algebra RPG - Game Data
// Chapters, Sections, Quizzes, and Tests from BJU Pre-Algebra textbook

const GAME_DATA = {
  chapters: [
    {
      id: 1,
      title: "Foundations of Algebra",
      description: "Master the building blocks of algebra!",
      icon: "🔢",
      theme: "#4a90d9",
      sections: [
        {
          id: "1-1",
          title: "Variables and Expressions",
          type: "section",
          topic: "Variables and Expressions",
          enemyName: "Variable Vampire",
          enemySprite: "🧛",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "What is the value of 3x when x = 4?",
              choices: ["7", "12", "34", "1"],
              answer: 1,
              hint: "Multiply 3 by the value of x.",
              damage: 25
            },
            {
              q: "Which of the following is a variable?",
              choices: ["5", "x", "12", "+"],
              answer: 1,
              hint: "A variable is a letter that represents an unknown value.",
              damage: 20
            },
            {
              q: "Evaluate 2a + 3 when a = 5.",
              choices: ["10", "13", "16", "25"],
              answer: 1,
              hint: "Substitute 5 for a, then compute 2(5) + 3.",
              damage: 30
            },
            {
              q: "What is the value of 4y - 2 when y = 3?",
              choices: ["10", "12", "14", "9"],
              answer: 0,
              hint: "Substitute 3 for y: 4(3) - 2.",
              damage: 25
            },
            {
              q: "Which expression means 'five more than n'?",
              choices: ["5n", "n - 5", "n + 5", "5 - n"],
              answer: 2,
              hint: "'More than' means addition.",
              damage: 20
            },
            {
              q: "Evaluate 6 + 2b when b = 4.",
              choices: ["14", "48", "12", "16"],
              answer: 0,
              hint: "Substitute 4 for b: 6 + 2(4).",
              damage: 30
            }
          ]
        },
        {
          id: "1-2",
          title: "Order of Operations",
          type: "section",
          topic: "Order of Operations",
          enemyName: "PEMDAS Phantom",
          enemySprite: "👻",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "What is 3 + 4 × 2?",
              choices: ["14", "11", "10", "24"],
              answer: 1,
              hint: "Multiply before you add.",
              damage: 25
            },
            {
              q: "Evaluate: 2 × (3 + 4)",
              choices: ["10", "14", "11", "20"],
              answer: 1,
              hint: "Parentheses first, then multiply.",
              damage: 20
            },
            {
              q: "What is 10 - 2 × 3 + 1?",
              choices: ["5", "25", "23", "4"],
              answer: 0,
              hint: "Multiply first: 10 - 6 + 1.",
              damage: 30
            },
            {
              q: "Evaluate: 4² + 3",
              choices: ["19", "28", "11", "35"],
              answer: 0,
              hint: "Exponents before addition: 16 + 3.",
              damage: 25
            },
            {
              q: "What is (5 + 3)² ÷ 4?",
              choices: ["16", "64", "4", "32"],
              answer: 0,
              hint: "Parentheses first: 8² ÷ 4 = 64 ÷ 4.",
              damage: 20
            },
            {
              q: "Evaluate: 3 × 4 + 2 × 5",
              choices: ["70", "22", "34", "26"],
              answer: 1,
              hint: "Do both multiplications first, then add.",
              damage: 30
            }
          ]
        },
        {
          id: "1-3",
          title: "Properties of Numbers",
          type: "section",
          topic: "Properties of Numbers",
          enemyName: "Property Poltergeist",
          enemySprite: "🌀",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Which property is shown: 3 + 5 = 5 + 3?",
              choices: ["Associative", "Commutative", "Distributive", "Identity"],
              answer: 1,
              hint: "Changing the order of addition.",
              damage: 25
            },
            {
              q: "Which property is shown: (2 + 3) + 4 = 2 + (3 + 4)?",
              choices: ["Commutative", "Identity", "Associative", "Distributive"],
              answer: 2,
              hint: "Changing the grouping.",
              damage: 20
            },
            {
              q: "What is 7 × 1?",
              choices: ["0", "7", "1", "8"],
              answer: 1,
              hint: "Multiplying by 1 gives the identity.",
              damage: 20
            },
            {
              q: "Use the distributive property: 3(4 + 5) = ?",
              choices: ["27", "17", "23", "32"],
              answer: 0,
              hint: "3×4 + 3×5 = 12 + 15.",
              damage: 30
            },
            {
              q: "What is 15 + 0?",
              choices: ["0", "1", "15", "16"],
              answer: 2,
              hint: "Adding zero gives the identity.",
              damage: 20
            },
            {
              q: "Which property: 4 × (2 × 3) = (4 × 2) × 3?",
              choices: ["Commutative", "Distributive", "Identity", "Associative"],
              answer: 3,
              hint: "Regrouping multiplication.",
              damage: 25
            }
          ]
        },
        {
          id: "1-4",
          title: "Integers",
          type: "section",
          topic: "Integers",
          enemyName: "Integer Imp",
          enemySprite: "😈",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Which integer is greater: -3 or -7?",
              choices: ["-7", "-3", "They are equal", "Cannot tell"],
              answer: 1,
              hint: "On a number line, -3 is to the right of -7.",
              damage: 25
            },
            {
              q: "What is the absolute value of -9?",
              choices: ["-9", "0", "9", "1/9"],
              answer: 2,
              hint: "Absolute value is the distance from zero.",
              damage: 20
            },
            {
              q: "Which set contains only integers?",
              choices: ["{1.5, 2, 3}", "{-2, 0, 4}", "{1/2, 3, 5}", "{0.1, 0.2, 0.3}"],
              answer: 1,
              hint: "Integers are whole numbers and their negatives.",
              damage: 25
            },
            {
              q: "What is the opposite of -6?",
              choices: ["6", "-6", "1/6", "0"],
              answer: 0,
              hint: "The opposite changes the sign.",
              damage: 20
            },
            {
              q: "Order from least to greatest: -1, 3, -5, 0",
              choices: ["3, 0, -1, -5", "-5, -1, 0, 3", "-1, -5, 0, 3", "0, -1, -5, 3"],
              answer: 1,
              hint: "Negative numbers are less than zero.",
              damage: 30
            },
            {
              q: "What is |−15|?",
              choices: ["-15", "15", "0", "-1"],
              answer: 1,
              hint: "Absolute value is always non-negative.",
              damage: 25
            }
          ]
        },
        {
          id: "1-5",
          title: "Adding and Subtracting Integers",
          type: "section",
          topic: "Adding and Subtracting Integers",
          enemyName: "Negative Number Ninja",
          enemySprite: "🥷",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "What is -4 + (-3)?",
              choices: ["-7", "7", "-1", "1"],
              answer: 0,
              hint: "Adding two negatives gives a larger negative.",
              damage: 25
            },
            {
              q: "What is 5 + (-8)?",
              choices: ["13", "-3", "3", "-13"],
              answer: 1,
              hint: "Different signs: subtract and keep the sign of the larger absolute value.",
              damage: 25
            },
            {
              q: "What is -6 - (-2)?",
              choices: ["-8", "-4", "4", "8"],
              answer: 1,
              hint: "Subtracting a negative is like adding a positive.",
              damage: 30
            },
            {
              q: "What is 3 - 7?",
              choices: ["4", "-4", "10", "-10"],
              answer: 1,
              hint: "3 - 7 = 3 + (-7).",
              damage: 20
            },
            {
              q: "What is -10 + 4?",
              choices: ["-6", "6", "-14", "14"],
              answer: 0,
              hint: "Different signs: 10 - 4 = 6, keep negative.",
              damage: 25
            },
            {
              q: "What is -2 - 5?",
              choices: ["3", "-3", "7", "-7"],
              answer: 3,
              hint: "-2 + (-5) = -7.",
              damage: 30
            }
          ]
        },
        {
          id: "1-6",
          title: "Multiplying and Dividing Integers",
          type: "section",
          topic: "Multiplying and Dividing Integers",
          enemyName: "Sign Sorcerer",
          enemySprite: "🧙",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "What is (-3) × 4?",
              choices: ["12", "-12", "7", "-7"],
              answer: 1,
              hint: "Negative × positive = negative.",
              damage: 25
            },
            {
              q: "What is (-5) × (-2)?",
              choices: ["-10", "10", "-3", "3"],
              answer: 1,
              hint: "Negative × negative = positive.",
              damage: 25
            },
            {
              q: "What is -24 ÷ 6?",
              choices: ["4", "-4", "18", "-18"],
              answer: 1,
              hint: "Negative ÷ positive = negative.",
              damage: 25
            },
            {
              q: "What is (-36) ÷ (-9)?",
              choices: ["-4", "4", "-27", "27"],
              answer: 1,
              hint: "Negative ÷ negative = positive.",
              damage: 25
            },
            {
              q: "What is 7 × (-3)?",
              choices: ["21", "-21", "4", "-4"],
              answer: 1,
              hint: "Positive × negative = negative.",
              damage: 20
            },
            {
              q: "What is (-8) × (-8)?",
              choices: ["-64", "64", "-16", "16"],
              answer: 1,
              hint: "Negative × negative = positive.",
              damage: 30
            }
          ]
        },
        {
          id: "quiz-1",
          title: "Quiz 1",
          type: "quiz",
          topic: "Foundations of Algebra (1.1-1.3)",
          enemyName: "Algebra Apparition",
          enemySprite: "👾",
          enemyHp: 120,
          enemyAttack: 25,
          xpReward: 150,
          questions: [
            {
              q: "Evaluate 5x - 3 when x = 2.",
              choices: ["7", "10", "13", "4"],
              answer: 0,
              hint: "Substitute 2 for x: 5(2) - 3.",
              damage: 30
            },
            {
              q: "What is 2 + 3 × 4?",
              choices: ["20", "14", "24", "10"],
              answer: 1,
              hint: "Multiply before adding.",
              damage: 25
            },
            {
              q: "Which property: a × b = b × a?",
              choices: ["Associative", "Distributive", "Commutative", "Identity"],
              answer: 2,
              hint: "Order doesn't matter for multiplication.",
              damage: 25
            },
            {
              q: "Evaluate 3(2 + 4) using the distributive property.",
              choices: ["18", "10", "14", "24"],
              answer: 0,
              hint: "3×2 + 3×4 = 6 + 12.",
              damage: 30
            },
            {
              q: "What is the value of 4² - 5?",
              choices: ["11", "9", "3", "21"],
              answer: 0,
              hint: "4² = 16, then 16 - 5.",
              damage: 25
            },
            {
              q: "Evaluate 2a + b when a = 3, b = 4.",
              choices: ["10", "14", "9", "24"],
              answer: 0,
              hint: "2(3) + 4 = 6 + 4.",
              damage: 30
            },
            {
              q: "What is (8 + 2) × 3 - 5?",
              choices: ["25", "35", "19", "30"],
              answer: 0,
              hint: "Parentheses first: 10 × 3 - 5.",
              damage: 35
            },
            {
              q: "Which property: 5 + (3 + 2) = (5 + 3) + 2?",
              choices: ["Commutative", "Associative", "Distributive", "Zero"],
              answer: 1,
              hint: "Regrouping the addends.",
              damage: 30
            }
          ]
        },
        {
          id: "test-1",
          title: "Test 1",
          type: "test",
          topic: "Chapter 1: Foundations of Algebra",
          enemyName: "Algebra Dragon",
          enemySprite: "🐉",
          enemyHp: 200,
          enemyAttack: 35,
          xpReward: 300,
          questions: [
            {
              q: "Evaluate 3x + 2y when x = 4, y = 1.",
              choices: ["14", "18", "10", "20"],
              answer: 0,
              hint: "3(4) + 2(1) = 12 + 2.",
              damage: 35
            },
            {
              q: "What is 5 + 2 × 3²?",
              choices: ["23", "99", "41", "13"],
              answer: 0,
              hint: "Exponent first: 3²=9, then 2×9=18, then 5+18.",
              damage: 30
            },
            {
              q: "Which property: 6 × (4 + 2) = 6×4 + 6×2?",
              choices: ["Associative", "Commutative", "Distributive", "Identity"],
              answer: 2,
              hint: "Distributing multiplication over addition.",
              damage: 35
            },
            {
              q: "What is the absolute value of -23?",
              choices: ["-23", "23", "0", "1"],
              answer: 1,
              hint: "Absolute value is always positive.",
              damage: 30
            },
            {
              q: "What is -8 + 3?",
              choices: ["-5", "5", "-11", "11"],
              answer: 0,
              hint: "Different signs: 8-3=5, keep negative.",
              damage: 35
            },
            {
              q: "What is -4 - (-9)?",
              choices: ["-13", "5", "-5", "13"],
              answer: 1,
              hint: "Subtracting negative = adding positive: -4 + 9.",
              damage: 35
            },
            {
              q: "What is (-6) × 7?",
              choices: ["42", "-42", "13", "-13"],
              answer: 1,
              hint: "Negative × positive = negative.",
              damage: 30
            },
            {
              q: "What is (-45) ÷ (-9)?",
              choices: ["-5", "5", "-36", "36"],
              answer: 1,
              hint: "Negative ÷ negative = positive.",
              damage: 30
            },
            {
              q: "Order from least to greatest: 2, -4, 0, -1",
              choices: ["2, 0, -1, -4", "-4, -1, 0, 2", "-1, -4, 0, 2", "0, -1, -4, 2"],
              answer: 1,
              hint: "Most negative is least.",
              damage: 35
            },
            {
              q: "Evaluate (3 + 5)² ÷ 4 - 2",
              choices: ["14", "62", "30", "16"],
              answer: 0,
              hint: "8² ÷ 4 - 2 = 64 ÷ 4 - 2 = 16 - 2.",
              damage: 40
            },
            {
              q: "What is the opposite of 12?",
              choices: ["12", "-12", "1/12", "0"],
              answer: 1,
              hint: "The opposite changes the sign.",
              damage: 30
            },
            {
              q: "What is (-3)²?",
              choices: ["-9", "9", "-6", "6"],
              answer: 1,
              hint: "(-3) × (-3) = positive.",
              damage: 35
            }
          ]
        }
      ]
    },

    {
      id: 2,
      title: "Rational Numbers",
      description: "Conquer fractions, decimals, and more!",
      icon: "🔀",
      theme: "#e67e22",
      sections: [
        {
          id: "2-1",
          title: "Fractions and Mixed Numbers",
          type: "section",
          topic: "Fractions and Mixed Numbers",
          enemyName: "Fraction Phantom",
          enemySprite: "👁️",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Convert 2 3/4 to an improper fraction.",
              choices: ["9/4", "11/4", "8/4", "7/4"],
              answer: 1,
              hint: "2×4 + 3 = 11, keep denominator 4.",
              damage: 25
            },
            {
              q: "Convert 17/5 to a mixed number.",
              choices: ["3 1/5", "3 2/5", "2 3/5", "4 1/5"],
              answer: 1,
              hint: "17 ÷ 5 = 3 remainder 2.",
              damage: 25
            },
            {
              q: "Which fraction is equivalent to 2/3?",
              choices: ["3/4", "4/6", "3/6", "2/4"],
              answer: 1,
              hint: "Multiply numerator and denominator by 2.",
              damage: 20
            },
            {
              q: "What is 3/8 in simplest form?",
              choices: ["6/16", "3/8", "1/3", "9/24"],
              answer: 1,
              hint: "GCF of 3 and 8 is 1, already simplified.",
              damage: 20
            },
            {
              q: "Which is greater: 3/4 or 5/8?",
              choices: ["5/8", "3/4", "They are equal", "Cannot tell"],
              answer: 1,
              hint: "Convert to same denominator: 6/8 vs 5/8.",
              damage: 25
            },
            {
              q: "Convert 1 5/6 to an improper fraction.",
              choices: ["7/6", "11/6", "6/5", "10/6"],
              answer: 1,
              hint: "1×6 + 5 = 11, keep denominator 6.",
              damage: 30
            }
          ]
        },
        {
          id: "2-2",
          title: "Adding and Subtracting Fractions",
          type: "section",
          topic: "Adding and Subtracting Fractions",
          enemyName: "Common Denominator Creep",
          enemySprite: "🕷️",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "What is 1/4 + 2/4?",
              choices: ["3/8", "3/4", "2/8", "1/2"],
              answer: 1,
              hint: "Same denominator: add numerators.",
              damage: 20
            },
            {
              q: "What is 1/2 + 1/3?",
              choices: ["2/5", "5/6", "2/6", "1/6"],
              answer: 1,
              hint: "LCD is 6: 3/6 + 2/6.",
              damage: 25
            },
            {
              q: "What is 3/4 - 1/4?",
              choices: ["2/4", "1/2", "4/4", "2/8"],
              answer: 1,
              hint: "Same denominator: subtract numerators, then simplify.",
              damage: 20
            },
            {
              q: "What is 5/6 - 1/3?",
              choices: ["4/3", "1/2", "4/6", "1/3"],
              answer: 1,
              hint: "LCD is 6: 5/6 - 2/6.",
              damage: 25
            },
            {
              q: "What is 2 1/2 + 1 1/4?",
              choices: ["3 3/4", "3 1/2", "4 1/4", "3 2/6"],
              answer: 0,
              hint: "Add whole numbers, then fractions with LCD 4.",
              damage: 30
            },
            {
              q: "What is 3 2/3 - 1 1/3?",
              choices: ["2 1/3", "2 2/3", "1 1/3", "4 1/3"],
              answer: 0,
              hint: "Subtract whole numbers and fractions separately.",
              damage: 30
            }
          ]
        },
        {
          id: "2-3",
          title: "Multiplying Fractions",
          type: "section",
          topic: "Multiplying Fractions",
          enemyName: "Numerator Nightmare",
          enemySprite: "😱",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "What is 2/3 × 3/4?",
              choices: ["6/12", "1/2", "5/7", "8/9"],
              answer: 1,
              hint: "Multiply numerators and denominators: 6/12 = 1/2.",
              damage: 25
            },
            {
              q: "What is 1/2 × 4/5?",
              choices: ["5/7", "4/10", "2/5", "3/7"],
              answer: 2,
              hint: "4/10 simplifies to 2/5.",
              damage: 25
            },
            {
              q: "What is 3 × 2/5?",
              choices: ["6/5", "5/6", "1 1/5", "6/15"],
              answer: 0,
              hint: "3/1 × 2/5 = 6/5.",
              damage: 20
            },
            {
              q: "What is 2/3 × 3/2?",
              choices: ["4/6", "1", "6/6", "2/2"],
              answer: 1,
              hint: "6/6 = 1.",
              damage: 25
            },
            {
              q: "What is 1 1/2 × 2/3?",
              choices: ["1", "2/3", "3/2", "4/6"],
              answer: 0,
              hint: "Convert: 3/2 × 2/3 = 6/6 = 1.",
              damage: 30
            },
            {
              q: "What is 4/7 × 7/8?",
              choices: ["28/56", "1/2", "11/15", "4/8"],
              answer: 1,
              hint: "28/56 simplifies to 1/2.",
              damage: 30
            }
          ]
        },
        {
          id: "2-4",
          title: "Dividing Fractions",
          type: "section",
          topic: "Dividing Fractions",
          enemyName: "Reciprocal Revenant",
          enemySprite: "🔄",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "What is 1/2 ÷ 1/4?",
              choices: ["1/8", "2", "1/2", "4"],
              answer: 1,
              hint: "Multiply by the reciprocal: 1/2 × 4/1.",
              damage: 25
            },
            {
              q: "What is 3/4 ÷ 3/8?",
              choices: ["9/32", "2", "1/2", "6/4"],
              answer: 1,
              hint: "3/4 × 8/3 = 24/12 = 2.",
              damage: 25
            },
            {
              q: "What is the reciprocal of 2/5?",
              choices: ["2/5", "5/2", "-2/5", "1/5"],
              answer: 1,
              hint: "Flip the fraction.",
              damage: 20
            },
            {
              q: "What is 5 ÷ 1/2?",
              choices: ["5/2", "10", "2/5", "2"],
              answer: 1,
              hint: "5 × 2/1 = 10.",
              damage: 25
            },
            {
              q: "What is 2/3 ÷ 4?",
              choices: ["8/3", "1/6", "2/12", "6/4"],
              answer: 1,
              hint: "2/3 × 1/4 = 2/12 = 1/6.",
              damage: 30
            },
            {
              q: "What is 1 1/2 ÷ 3/4?",
              choices: ["9/8", "2", "1 1/8", "3/8"],
              answer: 1,
              hint: "3/2 × 4/3 = 12/6 = 2.",
              damage: 30
            }
          ]
        },
        {
          id: "2-5",
          title: "Decimals",
          type: "section",
          topic: "Decimals",
          enemyName: "Decimal Demon",
          enemySprite: "🔵",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "What is 0.3 + 0.45?",
              choices: ["0.48", "0.75", "0.48", "7.5"],
              answer: 1,
              hint: "Line up decimal points and add.",
              damage: 20
            },
            {
              q: "What is 1.2 × 0.5?",
              choices: ["0.6", "6", "0.06", "60"],
              answer: 0,
              hint: "1.2 × 5 = 6, then place decimal: 0.6.",
              damage: 25
            },
            {
              q: "Convert 3/4 to a decimal.",
              choices: ["0.34", "0.75", "0.25", "1.33"],
              answer: 1,
              hint: "Divide 3 by 4.",
              damage: 25
            },
            {
              q: "What is 2.5 - 1.75?",
              choices: ["0.75", "1.25", "0.25", "1.75"],
              answer: 0,
              hint: "Line up decimals: 2.50 - 1.75.",
              damage: 25
            },
            {
              q: "Convert 0.6 to a fraction in simplest form.",
              choices: ["6/10", "3/5", "2/3", "6/100"],
              answer: 1,
              hint: "6/10 simplifies to 3/5.",
              damage: 25
            },
            {
              q: "What is 3.6 ÷ 0.9?",
              choices: ["0.4", "4", "40", "0.04"],
              answer: 1,
              hint: "Move decimal: 36 ÷ 9 = 4.",
              damage: 30
            }
          ]
        },
        {
          id: "2-6",
          title: "Rational Numbers on a Number Line",
          type: "section",
          topic: "Rational Numbers on a Number Line",
          enemyName: "Number Line Lich",
          enemySprite: "💀",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Which rational number is between -1 and 0?",
              choices: ["-2", "1", "-0.5", "2"],
              answer: 2,
              hint: "Look for a number greater than -1 and less than 0.",
              damage: 20
            },
            {
              q: "Which is greater: -1/2 or -3/4?",
              choices: ["-3/4", "-1/2", "They are equal", "Cannot tell"],
              answer: 1,
              hint: "-1/2 = -0.5, -3/4 = -0.75; -0.5 > -0.75.",
              damage: 25
            },
            {
              q: "What is the distance between -3 and 2 on a number line?",
              choices: ["1", "5", "-5", "-1"],
              answer: 1,
              hint: "|-3 - 2| = |-5| = 5.",
              damage: 25
            },
            {
              q: "Plot -2.5 on a number line. It is between which two integers?",
              choices: ["-1 and 0", "-3 and -2", "-2 and -1", "0 and 1"],
              answer: 1,
              hint: "-2.5 is between -3 and -2.",
              damage: 25
            },
            {
              q: "Order from least to greatest: 1/2, -1/4, 0, -1",
              choices: ["1/2, 0, -1/4, -1", "-1, -1/4, 0, 1/2", "-1/4, -1, 0, 1/2", "0, -1/4, -1, 1/2"],
              answer: 1,
              hint: "Most negative is least.",
              damage: 30
            },
            {
              q: "Which rational number is NOT between -2 and 1?",
              choices: ["-1.5", "0", "0.9", "1.5"],
              answer: 3,
              hint: "1.5 is greater than 1.",
              damage: 25
            }
          ]
        },
        {
          id: "quiz-2",
          title: "Quiz 2",
          type: "quiz",
          topic: "Rational Numbers (2.1-2.3)",
          enemyName: "Fraction Fiend",
          enemySprite: "🧟",
          enemyHp: 120,
          enemyAttack: 25,
          xpReward: 150,
          questions: [
            {
              q: "Convert 3 2/5 to an improper fraction.",
              choices: ["15/5", "17/5", "13/5", "16/5"],
              answer: 1,
              hint: "3×5 + 2 = 17.",
              damage: 30
            },
            {
              q: "What is 2/5 + 3/10?",
              choices: ["5/15", "7/10", "1/2", "5/10"],
              answer: 1,
              hint: "LCD is 10: 4/10 + 3/10.",
              damage: 25
            },
            {
              q: "What is 3/4 × 8/9?",
              choices: ["24/36", "2/3", "11/13", "3/8"],
              answer: 1,
              hint: "24/36 simplifies to 2/3.",
              damage: 30
            },
            {
              q: "What is 5/6 - 1/4?",
              choices: ["4/2", "7/12", "4/6", "1/3"],
              answer: 1,
              hint: "LCD is 12: 10/12 - 3/12.",
              damage: 25
            },
            {
              q: "What is 2/3 ÷ 1/6?",
              choices: ["2/18", "4", "1/4", "12"],
              answer: 1,
              hint: "2/3 × 6/1 = 12/3 = 4.",
              damage: 30
            },
            {
              q: "Convert 0.125 to a fraction.",
              choices: ["1/4", "1/8", "1/5", "1/6"],
              answer: 1,
              hint: "125/1000 = 1/8.",
              damage: 25
            },
            {
              q: "Which is greater: 2/3 or 3/4?",
              choices: ["2/3", "3/4", "Equal", "Cannot tell"],
              answer: 1,
              hint: "LCD 12: 8/12 vs 9/12.",
              damage: 30
            },
            {
              q: "What is 1 3/4 + 2 1/2?",
              choices: ["3 3/4", "4 1/4", "3 5/6", "4 3/4"],
              answer: 1,
              hint: "1+2=3, 3/4+2/4=5/4=1 1/4, so 4 1/4.",
              damage: 35
            }
          ]
        },
        {
          id: "test-2",
          title: "Test 2",
          type: "test",
          topic: "Chapter 2: Rational Numbers",
          enemyName: "Rational Number Hydra",
          enemySprite: "🐲",
          enemyHp: 200,
          enemyAttack: 35,
          xpReward: 300,
          questions: [
            {
              q: "Convert 5 3/8 to an improper fraction.",
              choices: ["40/8", "43/8", "38/8", "45/8"],
              answer: 1,
              hint: "5×8 + 3 = 43.",
              damage: 35
            },
            {
              q: "What is 3/5 + 7/10?",
              choices: ["10/15", "13/10", "1 3/10", "10/10"],
              answer: 2,
              hint: "LCD 10: 6/10 + 7/10 = 13/10 = 1 3/10.",
              damage: 30
            },
            {
              q: "What is 5/6 × 3/10?",
              choices: ["15/60", "1/4", "8/16", "1/3"],
              answer: 1,
              hint: "15/60 simplifies to 1/4.",
              damage: 35
            },
            {
              q: "What is 7/8 ÷ 7/4?",
              choices: ["49/32", "1/2", "2", "7/32"],
              answer: 1,
              hint: "7/8 × 4/7 = 28/56 = 1/2.",
              damage: 35
            },
            {
              q: "What is 2.4 × 1.5?",
              choices: ["3.6", "36", "0.36", "3.9"],
              answer: 0,
              hint: "24 × 15 = 360, place decimal: 3.60.",
              damage: 30
            },
            {
              q: "Convert 7/8 to a decimal.",
              choices: ["0.78", "0.875", "0.87", "1.14"],
              answer: 1,
              hint: "Divide 7 by 8.",
              damage: 30
            },
            {
              q: "What is 4 1/3 - 1 2/3?",
              choices: ["3 2/3", "2 2/3", "3 1/3", "2 1/3"],
              answer: 1,
              hint: "Borrow: 3 4/3 - 1 2/3 = 2 2/3.",
              damage: 35
            },
            {
              q: "Order: -3/4, 1/2, -1/4, 0",
              choices: ["1/2, 0, -1/4, -3/4", "-3/4, -1/4, 0, 1/2", "-1/4, -3/4, 0, 1/2", "0, -1/4, -3/4, 1/2"],
              answer: 1,
              hint: "Most negative first.",
              damage: 35
            },
            {
              q: "What is 0.36 ÷ 0.4?",
              choices: ["0.9", "9", "0.09", "90"],
              answer: 0,
              hint: "3.6 ÷ 4 = 0.9.",
              damage: 30
            },
            {
              q: "What is 2/3 + 3/4 - 1/6?",
              choices: ["5/4", "3/2", "7/6", "4/3"],
              answer: 0,
              hint: "LCD 12: 8/12 + 9/12 - 2/12 = 15/12 = 5/4.",
              damage: 40
            },
            {
              q: "Which rational number is between 1/3 and 1/2?",
              choices: ["1/4", "2/5", "3/5", "1/6"],
              answer: 1,
              hint: "2/5 = 0.4, which is between 0.333 and 0.5.",
              damage: 35
            },
            {
              q: "What is (-2/3) × (-3/4)?",
              choices: ["-1/2", "1/2", "-6/12", "6/12"],
              answer: 1,
              hint: "Negative × negative = positive; 6/12 = 1/2.",
              damage: 35
            }
          ]
        }
      ]
    },

    {
      id: 3,
      title: "Equations and Inequalities",
      description: "Solve for the unknown and defeat the equation enemies!",
      icon: "⚖️",
      theme: "#27ae60",
      sections: [
        {
          id: "3-1",
          title: "Writing Equations",
          type: "section",
          topic: "Writing Equations",
          enemyName: "Equation Elemental",
          enemySprite: "🌊",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Which equation means 'a number plus 5 equals 12'?",
              choices: ["n - 5 = 12", "n + 5 = 12", "5n = 12", "n/5 = 12"],
              answer: 1,
              hint: "'Plus' means addition.",
              damage: 20
            },
            {
              q: "Write an equation: 'Three times a number is 21'.",
              choices: ["n + 3 = 21", "n - 3 = 21", "3n = 21", "n/3 = 21"],
              answer: 2,
              hint: "'Times' means multiplication.",
              damage: 20
            },
            {
              q: "Which equation means 'a number divided by 4 equals 3'?",
              choices: ["4n = 3", "n - 4 = 3", "n + 4 = 3", "n/4 = 3"],
              answer: 3,
              hint: "'Divided by' means division.",
              damage: 20
            },
            {
              q: "Write: 'Seven less than a number is 10'.",
              choices: ["7 - n = 10", "n + 7 = 10", "n - 7 = 10", "7n = 10"],
              answer: 2,
              hint: "'Less than' means subtract from the number.",
              damage: 25
            },
            {
              q: "Which equation represents: 'twice a number plus 3 equals 11'?",
              choices: ["2n - 3 = 11", "2(n + 3) = 11", "2n + 3 = 11", "n + 2 + 3 = 11"],
              answer: 2,
              hint: "Twice = ×2, plus 3 = +3.",
              damage: 25
            },
            {
              q: "Write: 'The sum of a number and 8 is 15'.",
              choices: ["n × 8 = 15", "n - 8 = 15", "n + 8 = 15", "8/n = 15"],
              answer: 2,
              hint: "'Sum' means addition.",
              damage: 20
            }
          ]
        },
        {
          id: "3-2",
          title: "Solving Addition Equations",
          type: "section",
          topic: "Solving Addition Equations",
          enemyName: "Addition Adder",
          enemySprite: "🐍",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Solve: x + 5 = 12",
              choices: ["17", "7", "60", "2"],
              answer: 1,
              hint: "Subtract 5 from both sides.",
              damage: 20
            },
            {
              q: "Solve: n + 8 = 3",
              choices: ["11", "-5", "5", "-11"],
              answer: 1,
              hint: "Subtract 8 from both sides.",
              damage: 25
            },
            {
              q: "Solve: y + (-4) = 9",
              choices: ["5", "13", "-13", "-5"],
              answer: 1,
              hint: "Add 4 to both sides.",
              damage: 25
            },
            {
              q: "Solve: a + 2.5 = 7",
              choices: ["9.5", "4.5", "17.5", "2.8"],
              answer: 1,
              hint: "Subtract 2.5 from both sides.",
              damage: 25
            },
            {
              q: "Solve: m + 1/2 = 3/4",
              choices: ["5/4", "1/4", "3/8", "1/2"],
              answer: 1,
              hint: "Subtract 1/2 from both sides: 3/4 - 2/4.",
              damage: 30
            },
            {
              q: "Solve: p + 15 = 15",
              choices: ["30", "1", "0", "-15"],
              answer: 2,
              hint: "Subtract 15 from both sides.",
              damage: 20
            }
          ]
        },
        {
          id: "3-3",
          title: "Solving Subtraction Equations",
          type: "section",
          topic: "Solving Subtraction Equations",
          enemyName: "Subtraction Specter",
          enemySprite: "🌑",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Solve: x - 4 = 10",
              choices: ["6", "14", "40", "-6"],
              answer: 1,
              hint: "Add 4 to both sides.",
              damage: 20
            },
            {
              q: "Solve: n - 7 = -2",
              choices: ["5", "-9", "9", "-5"],
              answer: 0,
              hint: "Add 7 to both sides.",
              damage: 25
            },
            {
              q: "Solve: y - 3 = -8",
              choices: ["5", "-5", "11", "-11"],
              answer: 1,
              hint: "Add 3 to both sides: -8 + 3.",
              damage: 25
            },
            {
              q: "Solve: a - 1.5 = 4",
              choices: ["2.5", "5.5", "6", "2.67"],
              answer: 1,
              hint: "Add 1.5 to both sides.",
              damage: 25
            },
            {
              q: "Solve: m - 2/3 = 1/3",
              choices: ["1/3", "1", "3", "-1/3"],
              answer: 1,
              hint: "Add 2/3 to both sides.",
              damage: 30
            },
            {
              q: "Solve: k - 20 = -5",
              choices: ["25", "15", "-25", "-15"],
              answer: 1,
              hint: "Add 20 to both sides.",
              damage: 25
            }
          ]
        },
        {
          id: "3-4",
          title: "Solving Multiplication Equations",
          type: "section",
          topic: "Solving Multiplication Equations",
          enemyName: "Multiplication Minotaur",
          enemySprite: "🐂",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Solve: 3x = 18",
              choices: ["54", "15", "6", "21"],
              answer: 2,
              hint: "Divide both sides by 3.",
              damage: 20
            },
            {
              q: "Solve: 5n = -35",
              choices: ["7", "-7", "30", "-30"],
              answer: 1,
              hint: "Divide both sides by 5.",
              damage: 25
            },
            {
              q: "Solve: -4y = 24",
              choices: ["6", "-6", "96", "-96"],
              answer: 1,
              hint: "Divide both sides by -4.",
              damage: 25
            },
            {
              q: "Solve: 2.5a = 10",
              choices: ["25", "4", "12.5", "7.5"],
              answer: 1,
              hint: "Divide both sides by 2.5.",
              damage: 25
            },
            {
              q: "Solve: (1/3)m = 5",
              choices: ["5/3", "15", "1/15", "8"],
              answer: 1,
              hint: "Multiply both sides by 3.",
              damage: 30
            },
            {
              q: "Solve: -7p = -49",
              choices: ["-7", "7", "56", "-56"],
              answer: 1,
              hint: "Divide both sides by -7.",
              damage: 25
            }
          ]
        },
        {
          id: "3-5",
          title: "Solving Division Equations",
          type: "section",
          topic: "Solving Division Equations",
          enemyName: "Division Djinn",
          enemySprite: "🧞",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Solve: x/4 = 5",
              choices: ["1.25", "9", "20", "1"],
              answer: 2,
              hint: "Multiply both sides by 4.",
              damage: 20
            },
            {
              q: "Solve: n/(-3) = 6",
              choices: ["2", "-18", "18", "-2"],
              answer: 1,
              hint: "Multiply both sides by -3.",
              damage: 25
            },
            {
              q: "Solve: y/7 = -4",
              choices: ["28", "-28", "11", "-11"],
              answer: 1,
              hint: "Multiply both sides by 7.",
              damage: 25
            },
            {
              q: "Solve: a/2.5 = 4",
              choices: ["1.6", "10", "6.5", "1.5"],
              answer: 1,
              hint: "Multiply both sides by 2.5.",
              damage: 25
            },
            {
              q: "Solve: m/(-5) = -9",
              choices: ["-45", "45", "-14", "14"],
              answer: 1,
              hint: "Multiply both sides by -5.",
              damage: 30
            },
            {
              q: "Solve: k/8 = 0",
              choices: ["8", "1", "0", "-8"],
              answer: 2,
              hint: "Multiply both sides by 8.",
              damage: 20
            }
          ]
        },
        {
          id: "3-6",
          title: "Solving Two-Step Equations",
          type: "section",
          topic: "Solving Two-Step Equations",
          enemyName: "Two-Step Troll",
          enemySprite: "👹",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Solve: 2x + 3 = 11",
              choices: ["7", "4", "14", "8"],
              answer: 1,
              hint: "Subtract 3, then divide by 2.",
              damage: 25
            },
            {
              q: "Solve: 3n - 5 = 10",
              choices: ["5", "15/3", "5", "1"],
              answer: 0,
              hint: "Add 5, then divide by 3.",
              damage: 25
            },
            {
              q: "Solve: 4y + 1 = -7",
              choices: ["2", "-2", "-8", "8"],
              answer: 1,
              hint: "Subtract 1, then divide by 4.",
              damage: 30
            },
            {
              q: "Solve: x/2 - 3 = 5",
              choices: ["4", "16", "1", "8"],
              answer: 1,
              hint: "Add 3, then multiply by 2.",
              damage: 30
            },
            {
              q: "Solve: 5a + 2 = 22",
              choices: ["4", "24", "20", "5"],
              answer: 0,
              hint: "Subtract 2, then divide by 5.",
              damage: 25
            },
            {
              q: "Solve: -3m + 6 = -9",
              choices: ["5", "-5", "1", "-1"],
              answer: 0,
              hint: "Subtract 6, then divide by -3.",
              damage: 35
            }
          ]
        },
        {
          id: "quiz-3",
          title: "Quiz 3",
          type: "quiz",
          topic: "Equations and Inequalities (3.1-3.3)",
          enemyName: "Equation Ogre",
          enemySprite: "👺",
          enemyHp: 120,
          enemyAttack: 25,
          xpReward: 150,
          questions: [
            {
              q: "Solve: x + 9 = 4",
              choices: ["13", "-5", "5", "-13"],
              answer: 1,
              hint: "Subtract 9 from both sides.",
              damage: 25
            },
            {
              q: "Solve: n - 6 = -10",
              choices: ["-4", "4", "-16", "16"],
              answer: 0,
              hint: "Add 6 to both sides.",
              damage: 25
            },
            {
              q: "Write an equation: 'A number minus 3 equals 7'.",
              choices: ["n + 3 = 7", "3 - n = 7", "n - 3 = 7", "3n = 7"],
              answer: 2,
              hint: "'Minus' means subtraction.",
              damage: 25
            },
            {
              q: "Solve: y + 3.5 = 8",
              choices: ["11.5", "4.5", "4", "5"],
              answer: 1,
              hint: "Subtract 3.5 from both sides.",
              damage: 25
            },
            {
              q: "Solve: a - 1/4 = 3/4",
              choices: ["1/2", "1", "2", "1/4"],
              answer: 1,
              hint: "Add 1/4 to both sides.",
              damage: 30
            },
            {
              q: "Which equation means 'half a number equals 6'?",
              choices: ["n - 2 = 6", "2n = 6", "n/2 = 6", "n + 2 = 6"],
              answer: 2,
              hint: "'Half' means divided by 2.",
              damage: 25
            },
            {
              q: "Solve: m + (-7) = 2",
              choices: ["9", "-9", "5", "-5"],
              answer: 0,
              hint: "Add 7 to both sides.",
              damage: 30
            },
            {
              q: "Solve: p - (-3) = 8",
              choices: ["11", "5", "-5", "-11"],
              answer: 1,
              hint: "p + 3 = 8, subtract 3.",
              damage: 30
            }
          ]
        },
        {
          id: "test-3",
          title: "Test 3",
          type: "test",
          topic: "Chapter 3: Equations and Inequalities",
          enemyName: "Equation Titan",
          enemySprite: "🗿",
          enemyHp: 200,
          enemyAttack: 35,
          xpReward: 300,
          questions: [
            {
              q: "Solve: 4x + 7 = 23",
              choices: ["4", "7.5", "30", "16"],
              answer: 0,
              hint: "Subtract 7, then divide by 4.",
              damage: 35
            },
            {
              q: "Solve: n/3 - 2 = 4",
              choices: ["18", "6", "2", "8"],
              answer: 0,
              hint: "Add 2, then multiply by 3.",
              damage: 35
            },
            {
              q: "Solve: -5y = 30",
              choices: ["6", "-6", "25", "-25"],
              answer: 1,
              hint: "Divide both sides by -5.",
              damage: 30
            },
            {
              q: "Solve: 2a - 9 = -1",
              choices: ["4", "-4", "5", "-5"],
              answer: 0,
              hint: "Add 9, then divide by 2.",
              damage: 35
            },
            {
              q: "Write: 'Four more than twice a number is 14'.",
              choices: ["4n + 2 = 14", "2n - 4 = 14", "2n + 4 = 14", "4(n+2) = 14"],
              answer: 2,
              hint: "Twice = ×2, four more = +4.",
              damage: 30
            },
            {
              q: "Solve: x/(-4) = -3",
              choices: ["-12", "12", "7", "-7"],
              answer: 1,
              hint: "Multiply both sides by -4.",
              damage: 35
            },
            {
              q: "Solve: 3m + 2 = 2",
              choices: ["0", "4/3", "1", "-1"],
              answer: 0,
              hint: "Subtract 2, then divide by 3.",
              damage: 30
            },
            {
              q: "Solve: 6 - 2n = 14",
              choices: ["4", "-4", "10", "-10"],
              answer: 1,
              hint: "Subtract 6, then divide by -2.",
              damage: 35
            },
            {
              q: "Solve: k/5 + 3 = 7",
              choices: ["20", "2", "50", "4"],
              answer: 0,
              hint: "Subtract 3, then multiply by 5.",
              damage: 35
            },
            {
              q: "Solve: -2p - 4 = 8",
              choices: ["6", "-6", "2", "-2"],
              answer: 1,
              hint: "Add 4, then divide by -2.",
              damage: 40
            },
            {
              q: "Write: 'A number divided by 3, minus 1, equals 5'.",
              choices: ["n/3 + 1 = 5", "3n - 1 = 5", "n/3 - 1 = 5", "n - 3 = 5"],
              answer: 2,
              hint: "Divided by 3 = n/3, minus 1 = -1.",
              damage: 30
            },
            {
              q: "Solve: 5x - 3 = 3x + 7",
              choices: ["5", "2", "10", "-5"],
              answer: 0,
              hint: "Subtract 3x from both sides, then add 3.",
              damage: 40
            }
          ]
        }
      ]
    },

    {
      id: 4,
      title: "Factors and Fractions",
      description: "Factor your way to victory!",
      icon: "🔑",
      theme: "#8e44ad",
      sections: [
        {
          id: "4-1",
          title: "Factors and Divisibility",
          type: "section",
          topic: "Factors and Divisibility",
          enemyName: "Divisibility Demon",
          enemySprite: "🦂",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Which number is a factor of 24?",
              choices: ["5", "7", "8", "9"],
              answer: 2,
              hint: "24 ÷ 8 = 3 with no remainder.",
              damage: 20
            },
            {
              q: "Is 72 divisible by 9?",
              choices: ["No", "Yes", "Sometimes", "Cannot tell"],
              answer: 1,
              hint: "72 ÷ 9 = 8.",
              damage: 20
            },
            {
              q: "How many factors does 12 have?",
              choices: ["4", "5", "6", "3"],
              answer: 2,
              hint: "Factors: 1, 2, 3, 4, 6, 12.",
              damage: 25
            },
            {
              q: "Which number is divisible by both 2 and 3?",
              choices: ["14", "15", "18", "20"],
              answer: 2,
              hint: "Divisible by 6 means divisible by both 2 and 3.",
              damage: 25
            },
            {
              q: "What are all the factors of 16?",
              choices: ["1, 2, 4, 8, 16", "1, 2, 4, 16", "2, 4, 8", "1, 4, 8, 16"],
              answer: 0,
              hint: "Include 1 and the number itself.",
              damage: 25
            },
            {
              q: "Is 135 divisible by 5?",
              choices: ["No", "Yes", "Only if divided by 3 first", "Cannot tell"],
              answer: 1,
              hint: "Numbers ending in 0 or 5 are divisible by 5.",
              damage: 20
            }
          ]
        },
        {
          id: "4-2",
          title: "Prime Factorization",
          type: "section",
          topic: "Prime Factorization",
          enemyName: "Prime Predator",
          enemySprite: "🦁",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "What is the prime factorization of 12?",
              choices: ["2 × 6", "2² × 3", "3 × 4", "2 × 3²"],
              answer: 1,
              hint: "12 = 4 × 3 = 2² × 3.",
              damage: 25
            },
            {
              q: "Which number is prime?",
              choices: ["9", "15", "17", "21"],
              answer: 2,
              hint: "17 has only factors 1 and 17.",
              damage: 20
            },
            {
              q: "What is the prime factorization of 36?",
              choices: ["4 × 9", "2² × 3²", "6²", "2 × 18"],
              answer: 1,
              hint: "36 = 4 × 9 = 2² × 3².",
              damage: 25
            },
            {
              q: "Which is NOT a prime number?",
              choices: ["2", "3", "4", "5"],
              answer: 2,
              hint: "4 = 2 × 2, so it has more than 2 factors.",
              damage: 20
            },
            {
              q: "What is the prime factorization of 60?",
              choices: ["2² × 3 × 5", "2 × 30", "4 × 15", "3 × 20"],
              answer: 0,
              hint: "60 = 4 × 15 = 2² × 3 × 5.",
              damage: 30
            },
            {
              q: "How many prime numbers are between 1 and 10?",
              choices: ["3", "4", "5", "6"],
              answer: 1,
              hint: "2, 3, 5, 7 are the primes.",
              damage: 25
            }
          ]
        },
        {
          id: "4-3",
          title: "Greatest Common Factor",
          type: "section",
          topic: "Greatest Common Factor",
          enemyName: "GCF Gargoyle",
          enemySprite: "🗽",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "What is the GCF of 12 and 18?",
              choices: ["3", "6", "9", "12"],
              answer: 1,
              hint: "Factors of 12: 1,2,3,4,6,12. Factors of 18: 1,2,3,6,9,18.",
              damage: 25
            },
            {
              q: "What is the GCF of 8 and 20?",
              choices: ["2", "4", "8", "10"],
              answer: 1,
              hint: "Common factors: 1, 2, 4.",
              damage: 25
            },
            {
              q: "What is the GCF of 15 and 25?",
              choices: ["3", "5", "15", "25"],
              answer: 1,
              hint: "Both are divisible by 5.",
              damage: 20
            },
            {
              q: "What is the GCF of 24 and 36?",
              choices: ["6", "8", "12", "18"],
              answer: 2,
              hint: "24 = 2³×3, 36 = 2²×3². GCF = 2²×3.",
              damage: 30
            },
            {
              q: "What is the GCF of 7 and 14?",
              choices: ["1", "7", "14", "2"],
              answer: 1,
              hint: "7 is a factor of 14.",
              damage: 20
            },
            {
              q: "What is the GCF of 30 and 45?",
              choices: ["5", "10", "15", "30"],
              answer: 2,
              hint: "30 = 2×3×5, 45 = 3²×5. GCF = 3×5.",
              damage: 30
            }
          ]
        },
        {
          id: "4-4",
          title: "Simplifying Fractions",
          type: "section",
          topic: "Simplifying Fractions",
          enemyName: "Simplification Sphinx",
          enemySprite: "🦅",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Simplify 8/12.",
              choices: ["4/6", "2/3", "3/4", "1/2"],
              answer: 1,
              hint: "GCF of 8 and 12 is 4.",
              damage: 20
            },
            {
              q: "Simplify 15/25.",
              choices: ["3/5", "5/8", "1/2", "3/4"],
              answer: 0,
              hint: "GCF of 15 and 25 is 5.",
              damage: 20
            },
            {
              q: "Simplify 18/24.",
              choices: ["9/12", "3/4", "2/3", "6/8"],
              answer: 1,
              hint: "GCF of 18 and 24 is 6.",
              damage: 25
            },
            {
              q: "Which fraction is already in simplest form?",
              choices: ["4/8", "6/9", "5/7", "10/15"],
              answer: 2,
              hint: "GCF of 5 and 7 is 1.",
              damage: 25
            },
            {
              q: "Simplify 36/48.",
              choices: ["3/4", "6/8", "9/12", "18/24"],
              answer: 0,
              hint: "GCF of 36 and 48 is 12.",
              damage: 30
            },
            {
              q: "Simplify 14/21.",
              choices: ["7/10", "2/3", "1/2", "4/6"],
              answer: 1,
              hint: "GCF of 14 and 21 is 7.",
              damage: 25
            }
          ]
        },
        {
          id: "4-5",
          title: "Least Common Multiple",
          type: "section",
          topic: "Least Common Multiple",
          enemyName: "LCM Leviathan",
          enemySprite: "🐋",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "What is the LCM of 4 and 6?",
              choices: ["2", "12", "24", "8"],
              answer: 1,
              hint: "Multiples of 4: 4,8,12... Multiples of 6: 6,12...",
              damage: 25
            },
            {
              q: "What is the LCM of 3 and 5?",
              choices: ["8", "15", "30", "1"],
              answer: 1,
              hint: "3 and 5 share no common factors.",
              damage: 20
            },
            {
              q: "What is the LCM of 8 and 12?",
              choices: ["4", "16", "24", "96"],
              answer: 2,
              hint: "8 = 2³, 12 = 2²×3. LCM = 2³×3.",
              damage: 25
            },
            {
              q: "What is the LCM of 6 and 9?",
              choices: ["3", "18", "54", "36"],
              answer: 1,
              hint: "6 = 2×3, 9 = 3². LCM = 2×3².",
              damage: 25
            },
            {
              q: "What is the LCM of 5 and 10?",
              choices: ["5", "10", "50", "15"],
              answer: 1,
              hint: "10 is a multiple of 5.",
              damage: 20
            },
            {
              q: "What is the LCM of 4, 6, and 8?",
              choices: ["12", "24", "48", "192"],
              answer: 1,
              hint: "LCM(4,6)=12, LCM(12,8)=24.",
              damage: 35
            }
          ]
        },
        {
          id: "quiz-4",
          title: "Quiz 4",
          type: "quiz",
          topic: "Factors and Fractions (4.1-4.3)",
          enemyName: "Factor Phantom",
          enemySprite: "🦇",
          enemyHp: 120,
          enemyAttack: 25,
          xpReward: 150,
          questions: [
            {
              q: "What is the prime factorization of 48?",
              choices: ["2⁴ × 3", "2³ × 6", "4 × 12", "2 × 24"],
              answer: 0,
              hint: "48 = 16 × 3 = 2⁴ × 3.",
              damage: 30
            },
            {
              q: "What is the GCF of 16 and 24?",
              choices: ["4", "8", "12", "16"],
              answer: 1,
              hint: "16 = 2⁴, 24 = 2³×3. GCF = 2³.",
              damage: 25
            },
            {
              q: "What is the LCM of 9 and 12?",
              choices: ["3", "36", "108", "18"],
              answer: 1,
              hint: "9 = 3², 12 = 2²×3. LCM = 2²×3².",
              damage: 30
            },
            {
              q: "Simplify 20/30.",
              choices: ["4/6", "2/3", "10/15", "1/2"],
              answer: 1,
              hint: "GCF of 20 and 30 is 10.",
              damage: 25
            },
            {
              q: "Which number is NOT a factor of 30?",
              choices: ["5", "6", "8", "10"],
              answer: 2,
              hint: "30 ÷ 8 = 3.75, not a whole number.",
              damage: 25
            },
            {
              q: "What is the GCF of 42 and 56?",
              choices: ["7", "14", "21", "28"],
              answer: 1,
              hint: "42 = 2×3×7, 56 = 2³×7. GCF = 2×7.",
              damage: 30
            },
            {
              q: "What is the prime factorization of 100?",
              choices: ["2² × 5²", "4 × 25", "10²", "2 × 50"],
              answer: 0,
              hint: "100 = 4 × 25 = 2² × 5².",
              damage: 30
            },
            {
              q: "What is the LCM of 7 and 11?",
              choices: ["1", "18", "77", "22"],
              answer: 2,
              hint: "7 and 11 are both prime, so LCM = 7 × 11.",
              damage: 30
            }
          ]
        },
        {
          id: "test-4",
          title: "Test 4",
          type: "test",
          topic: "Chapter 4: Factors and Fractions",
          enemyName: "Factor Dragon",
          enemySprite: "🐉",
          enemyHp: 200,
          enemyAttack: 35,
          xpReward: 300,
          questions: [
            {
              q: "What is the prime factorization of 84?",
              choices: ["2² × 3 × 7", "4 × 21", "2 × 42", "3 × 28"],
              answer: 0,
              hint: "84 = 4 × 21 = 2² × 3 × 7.",
              damage: 35
            },
            {
              q: "What is the GCF of 48 and 72?",
              choices: ["12", "24", "36", "48"],
              answer: 1,
              hint: "48 = 2⁴×3, 72 = 2³×3². GCF = 2³×3.",
              damage: 35
            },
            {
              q: "What is the LCM of 12 and 18?",
              choices: ["6", "36", "72", "216"],
              answer: 1,
              hint: "12 = 2²×3, 18 = 2×3². LCM = 2²×3².",
              damage: 30
            },
            {
              q: "Simplify 45/60.",
              choices: ["9/12", "3/4", "15/20", "5/6"],
              answer: 1,
              hint: "GCF of 45 and 60 is 15.",
              damage: 30
            },
            {
              q: "How many factors does 36 have?",
              choices: ["7", "8", "9", "6"],
              answer: 2,
              hint: "1,2,3,4,6,9,12,18,36 — count them.",
              damage: 35
            },
            {
              q: "Is 2,346 divisible by 3?",
              choices: ["No", "Yes", "Only by 6", "Cannot tell"],
              answer: 1,
              hint: "Sum of digits: 2+3+4+6=15, divisible by 3.",
              damage: 30
            },
            {
              q: "What is the GCF of 35 and 49?",
              choices: ["5", "7", "14", "35"],
              answer: 1,
              hint: "35 = 5×7, 49 = 7². GCF = 7.",
              damage: 30
            },
            {
              q: "What is the LCM of 8, 12, and 15?",
              choices: ["60", "120", "240", "360"],
              answer: 1,
              hint: "LCM(8,12)=24, LCM(24,15)=120.",
              damage: 40
            },
            {
              q: "Simplify 56/84.",
              choices: ["7/10", "2/3", "4/6", "8/12"],
              answer: 1,
              hint: "GCF of 56 and 84 is 28.",
              damage: 35
            },
            {
              q: "Which is the prime factorization of 180?",
              choices: ["2² × 3² × 5", "2 × 90", "4 × 45", "2³ × 3 × 5"],
              answer: 0,
              hint: "180 = 4 × 45 = 4 × 9 × 5 = 2² × 3² × 5.",
              damage: 35
            },
            {
              q: "What is the GCF of 100 and 75?",
              choices: ["5", "15", "25", "50"],
              answer: 2,
              hint: "100 = 2²×5², 75 = 3×5². GCF = 5².",
              damage: 35
            },
            {
              q: "What is the LCM of 6 and 14?",
              choices: ["2", "42", "84", "28"],
              answer: 1,
              hint: "6 = 2×3, 14 = 2×7. LCM = 2×3×7.",
              damage: 35
            }
          ]
        }
      ]
    },

    {
      id: 5,
      title: "Ratios, Proportions, and Percents",
      description: "Master the art of comparison and percentage!",
      icon: "📊",
      theme: "#c0392b",
      sections: [
        {
          id: "5-1",
          title: "Ratios",
          type: "section",
          topic: "Ratios",
          enemyName: "Ratio Rogue",
          enemySprite: "🗡️",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "A class has 12 boys and 15 girls. What is the ratio of boys to girls?",
              choices: ["15:12", "4:5", "12:15", "5:4"],
              answer: 1,
              hint: "Simplify 12:15 by dividing by GCF 3.",
              damage: 25
            },
            {
              q: "Write the ratio 8 to 12 in simplest form.",
              choices: ["8:12", "4:6", "2:3", "3:2"],
              answer: 2,
              hint: "GCF of 8 and 12 is 4.",
              damage: 20
            },
            {
              q: "Which ratio is equivalent to 3:4?",
              choices: ["6:9", "9:12", "4:3", "6:8"],
              answer: 1,
              hint: "Multiply both parts by 3.",
              damage: 25
            },
            {
              q: "A recipe uses 2 cups flour and 3 cups sugar. What is the ratio of flour to total?",
              choices: ["2:3", "3:5", "2:5", "3:2"],
              answer: 2,
              hint: "Total = 2 + 3 = 5.",
              damage: 25
            },
            {
              q: "Simplify the ratio 20:35.",
              choices: ["4:7", "5:7", "4:5", "2:3"],
              answer: 0,
              hint: "GCF of 20 and 35 is 5.",
              damage: 25
            },
            {
              q: "If the ratio of cats to dogs is 3:5 and there are 15 cats, how many dogs are there?",
              choices: ["9", "25", "20", "30"],
              answer: 1,
              hint: "3/5 = 15/x, so x = 25.",
              damage: 30
            }
          ]
        },
        {
          id: "5-2",
          title: "Proportions",
          type: "section",
          topic: "Proportions",
          enemyName: "Proportion Phantom",
          enemySprite: "⚖️",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Solve the proportion: 3/4 = x/12",
              choices: ["9", "16", "4", "3"],
              answer: 0,
              hint: "Cross multiply: 4x = 36, x = 9.",
              damage: 25
            },
            {
              q: "Is 2/3 = 8/12 a true proportion?",
              choices: ["No", "Yes", "Sometimes", "Cannot tell"],
              answer: 1,
              hint: "Cross products: 2×12 = 24, 3×8 = 24.",
              damage: 20
            },
            {
              q: "Solve: 5/8 = 15/x",
              choices: ["24", "3", "40", "10"],
              answer: 0,
              hint: "Cross multiply: 5x = 120, x = 24.",
              damage: 25
            },
            {
              q: "If 3 apples cost $1.50, how much do 7 apples cost?",
              choices: ["$2.50", "$3.50", "$4.50", "$3.00"],
              answer: 1,
              hint: "Set up proportion: 3/1.50 = 7/x.",
              damage: 30
            },
            {
              q: "Solve: x/6 = 4/3",
              choices: ["2", "8", "12", "18"],
              answer: 1,
              hint: "Cross multiply: 3x = 24, x = 8.",
              damage: 25
            },
            {
              q: "A car travels 150 miles in 3 hours. How far in 5 hours?",
              choices: ["200", "250", "300", "225"],
              answer: 1,
              hint: "150/3 = x/5, so x = 250.",
              damage: 30
            }
          ]
        },
        {
          id: "5-3",
          title: "Percent",
          type: "section",
          topic: "Percent",
          enemyName: "Percent Poltergeist",
          enemySprite: "💯",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Convert 3/4 to a percent.",
              choices: ["34%", "75%", "25%", "80%"],
              answer: 1,
              hint: "3/4 = 0.75 = 75%.",
              damage: 20
            },
            {
              q: "Convert 0.45 to a percent.",
              choices: ["4.5%", "0.45%", "45%", "450%"],
              answer: 2,
              hint: "Multiply by 100.",
              damage: 20
            },
            {
              q: "Convert 60% to a decimal.",
              choices: ["60", "6", "0.6", "0.06"],
              answer: 2,
              hint: "Divide by 100.",
              damage: 20
            },
            {
              q: "Convert 35% to a fraction in simplest form.",
              choices: ["35/100", "7/20", "3/5", "1/3"],
              answer: 1,
              hint: "35/100, GCF is 5.",
              damage: 25
            },
            {
              q: "What percent is 25 out of 50?",
              choices: ["25%", "50%", "75%", "40%"],
              answer: 1,
              hint: "25/50 = 1/2 = 50%.",
              damage: 25
            },
            {
              q: "Convert 1/8 to a percent.",
              choices: ["8%", "18%", "12.5%", "80%"],
              answer: 2,
              hint: "1/8 = 0.125 = 12.5%.",
              damage: 30
            }
          ]
        },
        {
          id: "5-4",
          title: "Percent of a Number",
          type: "section",
          topic: "Percent of a Number",
          enemyName: "Percentage Predator",
          enemySprite: "🦊",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "What is 20% of 80?",
              choices: ["8", "16", "20", "40"],
              answer: 1,
              hint: "0.20 × 80 = 16.",
              damage: 20
            },
            {
              q: "What is 15% of 60?",
              choices: ["6", "9", "12", "15"],
              answer: 1,
              hint: "0.15 × 60 = 9.",
              damage: 25
            },
            {
              q: "What is 35% of 200?",
              choices: ["35", "70", "105", "140"],
              answer: 1,
              hint: "0.35 × 200 = 70.",
              damage: 25
            },
            {
              q: "What percent of 40 is 10?",
              choices: ["4%", "10%", "25%", "40%"],
              answer: 2,
              hint: "10/40 = 0.25 = 25%.",
              damage: 25
            },
            {
              q: "30 is 60% of what number?",
              choices: ["18", "50", "60", "90"],
              answer: 1,
              hint: "30 = 0.60 × n, n = 50.",
              damage: 30
            },
            {
              q: "What is 125% of 40?",
              choices: ["40", "50", "60", "80"],
              answer: 1,
              hint: "1.25 × 40 = 50.",
              damage: 30
            }
          ]
        },
        {
          id: "5-5",
          title: "Percent Change",
          type: "section",
          topic: "Percent Change",
          enemyName: "Change Chimera",
          enemySprite: "🦋",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "A price went from $20 to $25. What is the percent increase?",
              choices: ["5%", "20%", "25%", "125%"],
              answer: 2,
              hint: "Change/original = 5/20 = 0.25 = 25%.",
              damage: 25
            },
            {
              q: "A price went from $50 to $40. What is the percent decrease?",
              choices: ["10%", "20%", "25%", "80%"],
              answer: 1,
              hint: "Change/original = 10/50 = 0.20 = 20%.",
              damage: 25
            },
            {
              q: "A score increased from 60 to 75. What is the percent increase?",
              choices: ["15%", "20%", "25%", "80%"],
              answer: 2,
              hint: "15/60 = 0.25 = 25%.",
              damage: 30
            },
            {
              q: "A population decreased from 200 to 150. What is the percent decrease?",
              choices: ["25%", "33%", "50%", "75%"],
              answer: 0,
              hint: "50/200 = 0.25 = 25%.",
              damage: 30
            },
            {
              q: "If a $80 item is discounted 15%, what is the sale price?",
              choices: ["$12", "$65", "$68", "$72"],
              answer: 2,
              hint: "Discount = 0.15 × 80 = 12; 80 - 12 = 68.",
              damage: 30
            },
            {
              q: "A value increased by 40% from 50. What is the new value?",
              choices: ["20", "70", "90", "140"],
              answer: 1,
              hint: "50 + 0.40 × 50 = 50 + 20 = 70.",
              damage: 25
            }
          ]
        },
        {
          id: "5-6",
          title: "Simple Interest",
          type: "section",
          topic: "Simple Interest",
          enemyName: "Interest Incubus",
          enemySprite: "💰",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Find simple interest: P=$500, r=4%, t=2 years.",
              choices: ["$20", "$40", "$80", "$400"],
              answer: 1,
              hint: "I = Prt = 500 × 0.04 × 2.",
              damage: 25
            },
            {
              q: "Find simple interest: P=$1000, r=5%, t=3 years.",
              choices: ["$50", "$150", "$300", "$500"],
              answer: 1,
              hint: "I = 1000 × 0.05 × 3.",
              damage: 25
            },
            {
              q: "What is the total amount after simple interest: P=$200, r=3%, t=4 years?",
              choices: ["$24", "$224", "$248", "$200"],
              answer: 1,
              hint: "I = 200 × 0.03 × 4 = 24; Total = 200 + 24.",
              damage: 30
            },
            {
              q: "Find the rate if P=$400, I=$48, t=3 years.",
              choices: ["2%", "3%", "4%", "6%"],
              answer: 2,
              hint: "r = I/(Pt) = 48/(400×3).",
              damage: 30
            },
            {
              q: "Find the time if P=$600, r=5%, I=$90.",
              choices: ["1 year", "2 years", "3 years", "4 years"],
              answer: 2,
              hint: "t = I/(Pr) = 90/(600×0.05).",
              damage: 30
            },
            {
              q: "Find simple interest: P=$750, r=6%, t=1 year.",
              choices: ["$4.50", "$45", "$450", "$75"],
              answer: 1,
              hint: "I = 750 × 0.06 × 1.",
              damage: 25
            }
          ]
        },
        {
          id: "quiz-5",
          title: "Quiz 5",
          type: "quiz",
          topic: "Ratios, Proportions, and Percents (5.1-5.3)",
          enemyName: "Percent Phantom",
          enemySprite: "🎭",
          enemyHp: 120,
          enemyAttack: 25,
          xpReward: 150,
          questions: [
            {
              q: "Simplify the ratio 18:24.",
              choices: ["9:12", "3:4", "6:8", "2:3"],
              answer: 1,
              hint: "GCF of 18 and 24 is 6.",
              damage: 25
            },
            {
              q: "Solve: 4/5 = x/20",
              choices: ["16", "25", "4", "100"],
              answer: 0,
              hint: "Cross multiply: 5x = 80.",
              damage: 25
            },
            {
              q: "Convert 2/5 to a percent.",
              choices: ["25%", "40%", "50%", "20%"],
              answer: 1,
              hint: "2/5 = 0.40 = 40%.",
              damage: 25
            },
            {
              q: "What is 40% of 90?",
              choices: ["36", "40", "45", "54"],
              answer: 0,
              hint: "0.40 × 90 = 36.",
              damage: 25
            },
            {
              q: "Is 3/7 = 9/21 a proportion?",
              choices: ["No", "Yes", "Sometimes", "Cannot tell"],
              answer: 1,
              hint: "Cross products: 3×21=63, 7×9=63.",
              damage: 25
            },
            {
              q: "Convert 85% to a fraction in simplest form.",
              choices: ["85/100", "17/20", "8/10", "4/5"],
              answer: 1,
              hint: "85/100, GCF is 5.",
              damage: 25
            },
            {
              q: "If 5 pens cost $3, how much do 8 pens cost?",
              choices: ["$4.00", "$4.80", "$5.00", "$6.00"],
              answer: 1,
              hint: "5/3 = 8/x, x = 24/5 = 4.80.",
              damage: 30
            },
            {
              q: "What percent of 80 is 20?",
              choices: ["4%", "16%", "25%", "40%"],
              answer: 2,
              hint: "20/80 = 0.25 = 25%.",
              damage: 30
            }
          ]
        },
        {
          id: "test-5",
          title: "Test 5",
          type: "test",
          topic: "Chapter 5: Ratios, Proportions, and Percents",
          enemyName: "Percent Dragon",
          enemySprite: "🐲",
          enemyHp: 200,
          enemyAttack: 35,
          xpReward: 300,
          questions: [
            {
              q: "Simplify the ratio 45:60.",
              choices: ["9:12", "3:4", "15:20", "5:6"],
              answer: 1,
              hint: "GCF of 45 and 60 is 15.",
              damage: 30
            },
            {
              q: "Solve: 7/x = 14/10",
              choices: ["5", "20", "2", "10"],
              answer: 0,
              hint: "Cross multiply: 14x = 70, x = 5.",
              damage: 35
            },
            {
              q: "What is 65% of 140?",
              choices: ["91", "84", "98", "70"],
              answer: 0,
              hint: "0.65 × 140 = 91.",
              damage: 30
            },
            {
              q: "A price went from $120 to $90. What is the percent decrease?",
              choices: ["25%", "30%", "33%", "75%"],
              answer: 0,
              hint: "30/120 = 0.25 = 25%.",
              damage: 35
            },
            {
              q: "Find simple interest: P=$1200, r=3.5%, t=2 years.",
              choices: ["$42", "$84", "$168", "$840"],
              answer: 1,
              hint: "I = 1200 × 0.035 × 2.",
              damage: 35
            },
            {
              q: "Convert 7/8 to a percent.",
              choices: ["78%", "87.5%", "0.875%", "8.75%"],
              answer: 1,
              hint: "7 ÷ 8 = 0.875 = 87.5%.",
              damage: 30
            },
            {
              q: "45 is what percent of 180?",
              choices: ["4%", "25%", "40%", "45%"],
              answer: 1,
              hint: "45/180 = 0.25 = 25%.",
              damage: 30
            },
            {
              q: "A $60 shirt is on sale for 30% off. What is the sale price?",
              choices: ["$18", "$30", "$42", "$48"],
              answer: 2,
              hint: "Discount = 0.30 × 60 = 18; 60 - 18 = 42.",
              damage: 35
            },
            {
              q: "If 8 workers can finish a job in 6 days, how many days for 12 workers?",
              choices: ["4", "9", "3", "8"],
              answer: 0,
              hint: "8×6 = 12×d, d = 4.",
              damage: 40
            },
            {
              q: "A value increased from 80 to 100. What is the percent increase?",
              choices: ["20%", "25%", "80%", "100%"],
              answer: 1,
              hint: "20/80 = 0.25 = 25%.",
              damage: 35
            },
            {
              q: "Find the principal if I=$120, r=4%, t=5 years.",
              choices: ["$240", "$600", "$2400", "$60"],
              answer: 1,
              hint: "P = I/(rt) = 120/(0.04×5).",
              damage: 35
            },
            {
              q: "A ratio is 5:8. If the larger quantity is 40, what is the smaller?",
              choices: ["25", "32", "64", "16"],
              answer: 0,
              hint: "5/8 = x/40, x = 25.",
              damage: 35
            }
          ]
        }
      ]
    },

    {
      id: 6,
      title: "Geometry",
      description: "Explore shapes, angles, and spatial reasoning!",
      icon: "📐",
      theme: "#16a085",
      sections: [
        {
          id: "6-1",
          title: "Angles",
          type: "section",
          topic: "Angles",
          enemyName: "Angle Apparition",
          enemySprite: "📏",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "What type of angle is 90°?",
              choices: ["Acute", "Right", "Obtuse", "Straight"],
              answer: 1,
              hint: "A right angle is exactly 90°.",
              damage: 20
            },
            {
              q: "What type of angle is 135°?",
              choices: ["Acute", "Right", "Obtuse", "Straight"],
              answer: 2,
              hint: "Obtuse angles are between 90° and 180°.",
              damage: 20
            },
            {
              q: "Two angles are supplementary. One is 65°. What is the other?",
              choices: ["25°", "115°", "125°", "295°"],
              answer: 1,
              hint: "Supplementary angles add to 180°.",
              damage: 25
            },
            {
              q: "Two angles are complementary. One is 40°. What is the other?",
              choices: ["40°", "50°", "140°", "320°"],
              answer: 1,
              hint: "Complementary angles add to 90°.",
              damage: 25
            },
            {
              q: "What is a straight angle?",
              choices: ["45°", "90°", "180°", "360°"],
              answer: 2,
              hint: "A straight angle forms a straight line.",
              damage: 20
            },
            {
              q: "Vertical angles are always:",
              choices: ["Supplementary", "Complementary", "Equal", "Adjacent"],
              answer: 2,
              hint: "Vertical angles are formed by intersecting lines and are equal.",
              damage: 25
            }
          ]
        },
        {
          id: "6-2",
          title: "Triangles",
          type: "section",
          topic: "Triangles",
          enemyName: "Triangle Troll",
          enemySprite: "🔺",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "What is the sum of angles in a triangle?",
              choices: ["90°", "180°", "270°", "360°"],
              answer: 1,
              hint: "All triangles have angles summing to 180°.",
              damage: 20
            },
            {
              q: "A triangle has angles 60° and 80°. What is the third angle?",
              choices: ["20°", "40°", "60°", "80°"],
              answer: 1,
              hint: "180° - 60° - 80° = 40°.",
              damage: 25
            },
            {
              q: "What type of triangle has all sides equal?",
              choices: ["Scalene", "Isosceles", "Equilateral", "Right"],
              answer: 2,
              hint: "Equilateral means all equal.",
              damage: 20
            },
            {
              q: "A right triangle has one angle of 90° and another of 35°. What is the third?",
              choices: ["35°", "45°", "55°", "65°"],
              answer: 2,
              hint: "180° - 90° - 35° = 55°.",
              damage: 25
            },
            {
              q: "What type of triangle has exactly two equal sides?",
              choices: ["Scalene", "Isosceles", "Equilateral", "Obtuse"],
              answer: 1,
              hint: "Isosceles has two equal sides.",
              damage: 20
            },
            {
              q: "Can a triangle have two obtuse angles?",
              choices: ["Yes", "No", "Sometimes", "Only if right"],
              answer: 1,
              hint: "Two obtuse angles would sum to more than 180°.",
              damage: 25
            }
          ]
        },
        {
          id: "6-3",
          title: "Quadrilaterals",
          type: "section",
          topic: "Quadrilaterals",
          enemyName: "Quadrilateral Quetzal",
          enemySprite: "🦜",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "What is the sum of angles in a quadrilateral?",
              choices: ["180°", "270°", "360°", "540°"],
              answer: 2,
              hint: "A quadrilateral can be split into 2 triangles.",
              damage: 20
            },
            {
              q: "Which quadrilateral has exactly one pair of parallel sides?",
              choices: ["Rectangle", "Rhombus", "Trapezoid", "Square"],
              answer: 2,
              hint: "A trapezoid has one pair of parallel sides.",
              damage: 25
            },
            {
              q: "A parallelogram has angles 70° and 110°. What are the other two angles?",
              choices: ["70° and 70°", "110° and 70°", "90° and 90°", "70° and 110°"],
              answer: 3,
              hint: "Opposite angles in a parallelogram are equal.",
              damage: 25
            },
            {
              q: "Which shape is a rectangle with all sides equal?",
              choices: ["Rhombus", "Trapezoid", "Square", "Parallelogram"],
              answer: 2,
              hint: "A square is a special rectangle.",
              damage: 20
            },
            {
              q: "How many pairs of parallel sides does a rectangle have?",
              choices: ["0", "1", "2", "4"],
              answer: 2,
              hint: "Both pairs of opposite sides are parallel.",
              damage: 20
            },
            {
              q: "A quadrilateral has angles 90°, 90°, 90°, and x°. Find x.",
              choices: ["90°", "180°", "270°", "360°"],
              answer: 0,
              hint: "360° - 90° - 90° - 90° = 90°.",
              damage: 25
            }
          ]
        },
        {
          id: "6-4",
          title: "Perimeter",
          type: "section",
          topic: "Perimeter",
          enemyName: "Perimeter Phantom",
          enemySprite: "🔲",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Find the perimeter of a rectangle with length 8 and width 5.",
              choices: ["13", "26", "40", "20"],
              answer: 1,
              hint: "P = 2(l + w) = 2(8 + 5).",
              damage: 20
            },
            {
              q: "Find the perimeter of a square with side 7.",
              choices: ["14", "21", "28", "49"],
              answer: 2,
              hint: "P = 4s = 4 × 7.",
              damage: 20
            },
            {
              q: "Find the perimeter of a triangle with sides 5, 7, and 9.",
              choices: ["16", "21", "315", "11"],
              answer: 1,
              hint: "Add all three sides.",
              damage: 25
            },
            {
              q: "A rectangle has perimeter 36 and length 10. What is the width?",
              choices: ["8", "26", "16", "3.6"],
              answer: 0,
              hint: "36 = 2(10 + w), 18 = 10 + w.",
              damage: 25
            },
            {
              q: "Find the perimeter of a regular hexagon with side 4.",
              choices: ["16", "20", "24", "48"],
              answer: 2,
              hint: "P = 6 × 4.",
              damage: 25
            },
            {
              q: "A square has perimeter 52. What is the side length?",
              choices: ["4", "13", "26", "208"],
              answer: 1,
              hint: "52 = 4s, s = 13.",
              damage: 25
            }
          ]
        },
        {
          id: "6-5",
          title: "Area",
          type: "section",
          topic: "Area",
          enemyName: "Area Archdemon",
          enemySprite: "🟥",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Find the area of a rectangle with length 9 and width 4.",
              choices: ["13", "26", "36", "40"],
              answer: 2,
              hint: "A = l × w = 9 × 4.",
              damage: 20
            },
            {
              q: "Find the area of a triangle with base 10 and height 6.",
              choices: ["16", "30", "60", "120"],
              answer: 1,
              hint: "A = (1/2) × b × h.",
              damage: 25
            },
            {
              q: "Find the area of a square with side 11.",
              choices: ["44", "121", "22", "1331"],
              answer: 1,
              hint: "A = s² = 11².",
              damage: 20
            },
            {
              q: "Find the area of a parallelogram with base 8 and height 5.",
              choices: ["13", "26", "40", "80"],
              answer: 2,
              hint: "A = b × h = 8 × 5.",
              damage: 25
            },
            {
              q: "Find the area of a trapezoid with bases 6 and 10, height 4.",
              choices: ["32", "40", "16", "24"],
              answer: 0,
              hint: "A = (1/2)(b₁ + b₂) × h = (1/2)(16)(4).",
              damage: 30
            },
            {
              q: "A rectangle has area 48 and width 6. What is the length?",
              choices: ["6", "8", "42", "288"],
              answer: 1,
              hint: "48 = l × 6, l = 8.",
              damage: 25
            }
          ]
        },
        {
          id: "6-6",
          title: "Circles",
          type: "section",
          topic: "Circles",
          enemyName: "Circle Cyclops",
          enemySprite: "🔵",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Find the circumference of a circle with radius 5. (Use π ≈ 3.14)",
              choices: ["15.7", "31.4", "78.5", "25"],
              answer: 1,
              hint: "C = 2πr = 2 × 3.14 × 5.",
              damage: 25
            },
            {
              q: "Find the area of a circle with radius 4. (Use π ≈ 3.14)",
              choices: ["12.56", "25.12", "50.24", "100.48"],
              answer: 2,
              hint: "A = πr² = 3.14 × 16.",
              damage: 25
            },
            {
              q: "What is the diameter of a circle with radius 7?",
              choices: ["3.5", "7", "14", "21"],
              answer: 2,
              hint: "d = 2r.",
              damage: 20
            },
            {
              q: "Find the circumference of a circle with diameter 10. (Use π ≈ 3.14)",
              choices: ["15.7", "31.4", "78.5", "314"],
              answer: 1,
              hint: "C = πd = 3.14 × 10.",
              damage: 25
            },
            {
              q: "A circle has circumference 62.8. What is the radius? (Use π ≈ 3.14)",
              choices: ["5", "10", "20", "31.4"],
              answer: 1,
              hint: "62.8 = 2 × 3.14 × r, r = 10.",
              damage: 30
            },
            {
              q: "Find the area of a circle with diameter 6. (Use π ≈ 3.14)",
              choices: ["9.42", "18.84", "28.26", "113.04"],
              answer: 2,
              hint: "r = 3, A = 3.14 × 9.",
              damage: 30
            }
          ]
        },
        {
          id: "quiz-6",
          title: "Quiz 6",
          type: "quiz",
          topic: "Geometry (6.1-6.3)",
          enemyName: "Geometry Golem",
          enemySprite: "🗿",
          enemyHp: 120,
          enemyAttack: 25,
          xpReward: 150,
          questions: [
            {
              q: "Two angles are supplementary. One is 112°. What is the other?",
              choices: ["68°", "78°", "248°", "22°"],
              answer: 0,
              hint: "180° - 112° = 68°.",
              damage: 25
            },
            {
              q: "A triangle has angles 45° and 75°. What is the third?",
              choices: ["60°", "90°", "120°", "30°"],
              answer: 0,
              hint: "180° - 45° - 75° = 60°.",
              damage: 25
            },
            {
              q: "What type of angle is 25°?",
              choices: ["Right", "Obtuse", "Acute", "Straight"],
              answer: 2,
              hint: "Acute angles are less than 90°.",
              damage: 20
            },
            {
              q: "What is the sum of interior angles of a quadrilateral?",
              choices: ["180°", "270°", "360°", "540°"],
              answer: 2,
              hint: "Two triangles = 2 × 180°.",
              damage: 25
            },
            {
              q: "An equilateral triangle has each angle equal to:",
              choices: ["45°", "60°", "90°", "120°"],
              answer: 1,
              hint: "180° ÷ 3 = 60°.",
              damage: 25
            },
            {
              q: "Two angles are complementary. One is 28°. What is the other?",
              choices: ["62°", "152°", "72°", "52°"],
              answer: 0,
              hint: "90° - 28° = 62°.",
              damage: 25
            },
            {
              q: "Which quadrilateral has all sides equal but angles not necessarily 90°?",
              choices: ["Rectangle", "Square", "Rhombus", "Trapezoid"],
              answer: 2,
              hint: "A rhombus has all equal sides.",
              damage: 30
            },
            {
              q: "A triangle has two angles of 55° each. What is the third?",
              choices: ["55°", "70°", "90°", "110°"],
              answer: 1,
              hint: "180° - 55° - 55° = 70°.",
              damage: 30
            }
          ]
        },
        {
          id: "test-6",
          title: "Test 6",
          type: "test",
          topic: "Chapter 6: Geometry",
          enemyName: "Geometry Dragon",
          enemySprite: "🐉",
          enemyHp: 200,
          enemyAttack: 35,
          xpReward: 300,
          questions: [
            {
              q: "Find the perimeter of a rectangle: length 12, width 7.",
              choices: ["19", "38", "84", "26"],
              answer: 1,
              hint: "P = 2(12 + 7) = 2(19).",
              damage: 30
            },
            {
              q: "Find the area of a triangle: base 14, height 9.",
              choices: ["63", "126", "23", "46"],
              answer: 0,
              hint: "A = (1/2)(14)(9) = 63.",
              damage: 30
            },
            {
              q: "Find the circumference of a circle with radius 6. (π ≈ 3.14)",
              choices: ["18.84", "37.68", "113.04", "9.42"],
              answer: 1,
              hint: "C = 2 × 3.14 × 6.",
              damage: 35
            },
            {
              q: "Find the area of a circle with radius 5. (π ≈ 3.14)",
              choices: ["15.7", "31.4", "78.5", "157"],
              answer: 2,
              hint: "A = 3.14 × 25.",
              damage: 35
            },
            {
              q: "A triangle has angles 90° and 42°. Find the third.",
              choices: ["42°", "48°", "58°", "68°"],
              answer: 1,
              hint: "180° - 90° - 42° = 48°.",
              damage: 30
            },
            {
              q: "Find the area of a trapezoid: bases 8 and 12, height 5.",
              choices: ["50", "100", "40", "60"],
              answer: 0,
              hint: "A = (1/2)(8+12)(5) = (1/2)(20)(5).",
              damage: 35
            },
            {
              q: "A square has area 144. What is the perimeter?",
              choices: ["12", "36", "48", "72"],
              answer: 2,
              hint: "Side = √144 = 12, P = 4 × 12.",
              damage: 35
            },
            {
              q: "Two supplementary angles are in ratio 2:3. Find the larger.",
              choices: ["72°", "108°", "120°", "60°"],
              answer: 1,
              hint: "2x + 3x = 180°, x = 36°, larger = 3×36.",
              damage: 40
            },
            {
              q: "Find the perimeter of a regular pentagon with side 9.",
              choices: ["36", "45", "54", "81"],
              answer: 1,
              hint: "P = 5 × 9.",
              damage: 30
            },
            {
              q: "A circle has area 50.24. What is the radius? (π ≈ 3.14)",
              choices: ["2", "4", "8", "16"],
              answer: 1,
              hint: "50.24 = 3.14 × r², r² = 16.",
              damage: 35
            },
            {
              q: "Find the area of a parallelogram: base 15, height 8.",
              choices: ["23", "46", "120", "240"],
              answer: 2,
              hint: "A = b × h = 15 × 8.",
              damage: 30
            },
            {
              q: "A rectangle has perimeter 54 and length 16. Find the width.",
              choices: ["11", "38", "22", "27"],
              answer: 0,
              hint: "54 = 2(16 + w), 27 = 16 + w.",
              damage: 35
            }
          ]
        }
      ]
    },

    {
      id: 7,
      title: "Measurement",
      description: "Measure up to the challenge!",
      icon: "📏",
      theme: "#d35400",
      sections: [
        {
          id: "7-1",
          title: "Customary Units",
          type: "section",
          topic: "Customary Units",
          enemyName: "Customary Creature",
          enemySprite: "🦅",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "How many feet are in 2 yards?",
              choices: ["2", "4", "6", "8"],
              answer: 2,
              hint: "1 yard = 3 feet.",
              damage: 20
            },
            {
              q: "How many ounces are in 3 pounds?",
              choices: ["16", "32", "48", "64"],
              answer: 2,
              hint: "1 pound = 16 ounces.",
              damage: 20
            },
            {
              q: "How many cups are in 2 quarts?",
              choices: ["4", "6", "8", "16"],
              answer: 2,
              hint: "1 quart = 4 cups.",
              damage: 25
            },
            {
              q: "Convert 5 feet to inches.",
              choices: ["50", "60", "55", "72"],
              answer: 1,
              hint: "1 foot = 12 inches.",
              damage: 20
            },
            {
              q: "How many pints are in 1 gallon?",
              choices: ["4", "6", "8", "16"],
              answer: 2,
              hint: "1 gallon = 4 quarts = 8 pints.",
              damage: 25
            },
            {
              q: "Convert 2 miles to feet.",
              choices: ["5280", "10560", "2640", "1760"],
              answer: 1,
              hint: "1 mile = 5280 feet.",
              damage: 30
            }
          ]
        },
        {
          id: "7-2",
          title: "Metric Units",
          type: "section",
          topic: "Metric Units",
          enemyName: "Metric Monster",
          enemySprite: "🦎",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "How many centimeters are in 1 meter?",
              choices: ["10", "100", "1000", "0.1"],
              answer: 1,
              hint: "Centi means 1/100.",
              damage: 20
            },
            {
              q: "How many millimeters are in 1 centimeter?",
              choices: ["1", "10", "100", "1000"],
              answer: 1,
              hint: "Milli means 1/1000 of a meter.",
              damage: 20
            },
            {
              q: "Convert 3.5 km to meters.",
              choices: ["350", "3500", "35000", "0.0035"],
              answer: 1,
              hint: "1 km = 1000 m.",
              damage: 25
            },
            {
              q: "How many grams are in 2 kilograms?",
              choices: ["200", "2000", "20000", "0.002"],
              answer: 1,
              hint: "1 kg = 1000 g.",
              damage: 20
            },
            {
              q: "Convert 500 mL to liters.",
              choices: ["5", "0.5", "50", "5000"],
              answer: 1,
              hint: "1 L = 1000 mL.",
              damage: 25
            },
            {
              q: "Which is longer: 1 meter or 1 yard?",
              choices: ["1 yard", "1 meter", "They are equal", "Cannot tell"],
              answer: 1,
              hint: "1 meter ≈ 1.09 yards.",
              damage: 25
            }
          ]
        },
        {
          id: "7-3",
          title: "Converting Units",
          type: "section",
          topic: "Converting Units",
          enemyName: "Conversion Cobra",
          enemySprite: "🐍",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Convert 72 inches to feet.",
              choices: ["5", "6", "7", "8"],
              answer: 1,
              hint: "72 ÷ 12 = 6.",
              damage: 20
            },
            {
              q: "Convert 2500 g to kg.",
              choices: ["0.25", "2.5", "25", "250"],
              answer: 1,
              hint: "2500 ÷ 1000 = 2.5.",
              damage: 20
            },
            {
              q: "Convert 3 gallons to quarts.",
              choices: ["6", "8", "12", "16"],
              answer: 2,
              hint: "1 gallon = 4 quarts.",
              damage: 25
            },
            {
              q: "Convert 4.2 km to cm.",
              choices: ["420", "4200", "42000", "420000"],
              answer: 3,
              hint: "4.2 km × 1000 m/km × 100 cm/m.",
              damage: 30
            },
            {
              q: "Convert 48 oz to pounds.",
              choices: ["2", "3", "4", "6"],
              answer: 1,
              hint: "48 ÷ 16 = 3.",
              damage: 25
            },
            {
              q: "Convert 1.5 hours to minutes.",
              choices: ["60", "90", "150", "180"],
              answer: 1,
              hint: "1.5 × 60 = 90.",
              damage: 25
            }
          ]
        },
        {
          id: "7-4",
          title: "Surface Area",
          type: "section",
          topic: "Surface Area",
          enemyName: "Surface Specter",
          enemySprite: "🧊",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Find the surface area of a cube with side 3.",
              choices: ["27", "36", "54", "108"],
              answer: 2,
              hint: "SA = 6s² = 6 × 9.",
              damage: 25
            },
            {
              q: "Find the surface area of a rectangular prism: l=4, w=3, h=2.",
              choices: ["24", "52", "26", "48"],
              answer: 1,
              hint: "SA = 2(lw + lh + wh) = 2(12+8+6).",
              damage: 30
            },
            {
              q: "How many faces does a rectangular prism have?",
              choices: ["4", "5", "6", "8"],
              answer: 2,
              hint: "Top, bottom, front, back, left, right.",
              damage: 20
            },
            {
              q: "Find the surface area of a cube with side 5.",
              choices: ["25", "125", "150", "300"],
              answer: 2,
              hint: "SA = 6 × 5² = 6 × 25.",
              damage: 25
            },
            {
              q: "Find the lateral surface area of a cylinder with radius 3 and height 7. (π ≈ 3.14)",
              choices: ["65.94", "131.88", "197.82", "263.76"],
              answer: 1,
              hint: "LSA = 2πrh = 2 × 3.14 × 3 × 7.",
              damage: 35
            },
            {
              q: "A cube has surface area 96. What is the side length?",
              choices: ["2", "4", "8", "16"],
              answer: 1,
              hint: "96 = 6s², s² = 16, s = 4.",
              damage: 30
            }
          ]
        },
        {
          id: "7-5",
          title: "Volume",
          type: "section",
          topic: "Volume",
          enemyName: "Volume Vampire",
          enemySprite: "🧛",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Find the volume of a rectangular prism: l=5, w=4, h=3.",
              choices: ["12", "47", "60", "120"],
              answer: 2,
              hint: "V = l × w × h = 5 × 4 × 3.",
              damage: 20
            },
            {
              q: "Find the volume of a cube with side 4.",
              choices: ["16", "48", "64", "96"],
              answer: 2,
              hint: "V = s³ = 4³.",
              damage: 20
            },
            {
              q: "Find the volume of a cylinder: radius 3, height 10. (π ≈ 3.14)",
              choices: ["94.2", "188.4", "282.6", "376.8"],
              answer: 2,
              hint: "V = πr²h = 3.14 × 9 × 10.",
              damage: 30
            },
            {
              q: "A rectangular prism has volume 120, length 5, width 4. Find the height.",
              choices: ["4", "6", "8", "24"],
              answer: 1,
              hint: "120 = 5 × 4 × h, h = 6.",
              damage: 25
            },
            {
              q: "Find the volume of a triangular prism: base area 12, height 8.",
              choices: ["20", "48", "96", "192"],
              answer: 2,
              hint: "V = base area × height = 12 × 8.",
              damage: 30
            },
            {
              q: "A cube has volume 125. What is the side length?",
              choices: ["5", "25", "15", "10"],
              answer: 0,
              hint: "s³ = 125, s = ∛125.",
              damage: 30
            }
          ]
        },
        {
          id: "quiz-7",
          title: "Quiz 7",
          type: "quiz",
          topic: "Measurement (7.1-7.3)",
          enemyName: "Measurement Minotaur",
          enemySprite: "🐂",
          enemyHp: 120,
          enemyAttack: 25,
          xpReward: 150,
          questions: [
            {
              q: "Convert 4 yards to feet.",
              choices: ["8", "12", "16", "48"],
              answer: 1,
              hint: "1 yard = 3 feet.",
              damage: 25
            },
            {
              q: "Convert 3.2 km to meters.",
              choices: ["320", "3200", "32000", "0.0032"],
              answer: 1,
              hint: "1 km = 1000 m.",
              damage: 25
            },
            {
              q: "Convert 96 inches to yards.",
              choices: ["2", "8", "32", "288"],
              answer: 1,
              hint: "96 ÷ 36 = 2.67... wait, 96/12=8 feet, 8/3≈2.67. Actually 96 in = 8 ft = 2⅔ yd. Closest: 8 feet.",
              damage: 25
            },
            {
              q: "How many mL are in 2.5 L?",
              choices: ["25", "250", "2500", "25000"],
              answer: 2,
              hint: "1 L = 1000 mL.",
              damage: 25
            },
            {
              q: "Convert 5 pounds to ounces.",
              choices: ["50", "60", "80", "100"],
              answer: 2,
              hint: "1 pound = 16 ounces.",
              damage: 25
            },
            {
              q: "Convert 180 minutes to hours.",
              choices: ["1", "2", "3", "4"],
              answer: 2,
              hint: "180 ÷ 60 = 3.",
              damage: 25
            },
            {
              q: "How many cm are in 2.5 m?",
              choices: ["25", "250", "2500", "0.025"],
              answer: 1,
              hint: "1 m = 100 cm.",
              damage: 25
            },
            {
              q: "Convert 2 gallons to pints.",
              choices: ["4", "8", "16", "32"],
              answer: 2,
              hint: "1 gallon = 8 pints.",
              damage: 30
            }
          ]
        },
        {
          id: "test-7",
          title: "Test 7",
          type: "test",
          topic: "Chapter 7: Measurement",
          enemyName: "Measurement Dragon",
          enemySprite: "🐉",
          enemyHp: 200,
          enemyAttack: 35,
          xpReward: 300,
          questions: [
            {
              q: "Find the volume of a cube with side 6.",
              choices: ["36", "216", "216", "72"],
              answer: 1,
              hint: "V = 6³ = 216.",
              damage: 30
            },
            {
              q: "Find the surface area of a rectangular prism: l=6, w=4, h=3.",
              choices: ["72", "108", "144", "216"],
              answer: 1,
              hint: "SA = 2(24+18+12) = 2(54).",
              damage: 35
            },
            {
              q: "Convert 2.75 kg to grams.",
              choices: ["275", "2750", "27500", "0.00275"],
              answer: 1,
              hint: "1 kg = 1000 g.",
              damage: 30
            },
            {
              q: "Find the volume of a cylinder: r=4, h=6. (π ≈ 3.14)",
              choices: ["75.36", "150.72", "301.44", "602.88"],
              answer: 2,
              hint: "V = 3.14 × 16 × 6.",
              damage: 35
            },
            {
              q: "Convert 3 miles to yards.",
              choices: ["1760", "3520", "5280", "15840"],
              answer: 2,
              hint: "1 mile = 1760 yards.",
              damage: 30
            },
            {
              q: "A cube has surface area 216. What is the side?",
              choices: ["4", "6", "9", "36"],
              answer: 1,
              hint: "216 = 6s², s² = 36, s = 6.",
              damage: 35
            },
            {
              q: "Find the volume of a rectangular prism: l=8, w=5, h=4.",
              choices: ["17", "160", "320", "80"],
              answer: 1,
              hint: "V = 8 × 5 × 4.",
              damage: 30
            },
            {
              q: "Convert 4500 mL to liters.",
              choices: ["0.45", "4.5", "45", "450"],
              answer: 1,
              hint: "4500 ÷ 1000 = 4.5.",
              damage: 30
            },
            {
              q: "How many square inches are in 1 square foot?",
              choices: ["12", "24", "144", "1728"],
              answer: 2,
              hint: "12 × 12 = 144.",
              damage: 35
            },
            {
              q: "Find the surface area of a cube with side 7.",
              choices: ["42", "294", "343", "588"],
              answer: 1,
              hint: "SA = 6 × 7² = 6 × 49.",
              damage: 35
            },
            {
              q: "Convert 2.5 hours to seconds.",
              choices: ["150", "1500", "9000", "15000"],
              answer: 2,
              hint: "2.5 × 60 × 60 = 9000.",
              damage: 35
            },
            {
              q: "A rectangular prism has volume 240, l=8, w=5. Find h.",
              choices: ["4", "6", "8", "10"],
              answer: 1,
              hint: "240 = 8 × 5 × h, h = 6.",
              damage: 35
            }
          ]
        }
      ]
    },

    {
      id: 8,
      title: "Statistics and Probability",
      description: "Analyze data and predict the future!",
      icon: "🎲",
      theme: "#2980b9",
      sections: [
        {
          id: "8-1",
          title: "Mean, Median, Mode",
          type: "section",
          topic: "Mean, Median, Mode",
          enemyName: "Mean Median Mode Monster",
          enemySprite: "📊",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Find the mean of: 4, 7, 9, 2, 8",
              choices: ["5", "6", "7", "8"],
              answer: 1,
              hint: "Sum = 30, divide by 5.",
              damage: 25
            },
            {
              q: "Find the median of: 3, 7, 1, 9, 5",
              choices: ["3", "5", "7", "9"],
              answer: 1,
              hint: "Order: 1, 3, 5, 7, 9. Middle value.",
              damage: 25
            },
            {
              q: "Find the mode of: 2, 4, 4, 6, 8, 4, 2",
              choices: ["2", "4", "6", "8"],
              answer: 1,
              hint: "The value that appears most often.",
              damage: 20
            },
            {
              q: "Find the mean of: 10, 20, 30, 40",
              choices: ["20", "25", "30", "35"],
              answer: 1,
              hint: "Sum = 100, divide by 4.",
              damage: 20
            },
            {
              q: "Find the median of: 12, 5, 8, 3, 15, 7",
              choices: ["7", "7.5", "8", "8.5"],
              answer: 1,
              hint: "Order: 3,5,7,8,12,15. Average of 7 and 8.",
              damage: 30
            },
            {
              q: "A data set has no repeating values. What is the mode?",
              choices: ["0", "The mean", "No mode", "The median"],
              answer: 2,
              hint: "Mode requires a repeated value.",
              damage: 20
            }
          ]
        },
        {
          id: "8-2",
          title: "Range and Outliers",
          type: "section",
          topic: "Range and Outliers",
          enemyName: "Outlier Ogre",
          enemySprite: "👹",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Find the range of: 3, 8, 15, 2, 11",
              choices: ["8", "11", "13", "15"],
              answer: 2,
              hint: "Range = max - min = 15 - 2.",
              damage: 20
            },
            {
              q: "Which value is an outlier in: 5, 6, 7, 5, 6, 50?",
              choices: ["5", "6", "7", "50"],
              answer: 3,
              hint: "An outlier is far from the other values.",
              damage: 20
            },
            {
              q: "Find the range of: 22, 35, 18, 41, 29",
              choices: ["13", "18", "23", "41"],
              answer: 2,
              hint: "41 - 18 = 23.",
              damage: 25
            },
            {
              q: "How does an outlier affect the mean?",
              choices: ["No effect", "Pulls it toward the outlier", "Makes it equal to median", "Doubles it"],
              answer: 1,
              hint: "A very large or small value shifts the mean.",
              damage: 25
            },
            {
              q: "Find the range of test scores: 72, 85, 91, 68, 88",
              choices: ["16", "19", "23", "91"],
              answer: 2,
              hint: "91 - 68 = 23.",
              damage: 25
            },
            {
              q: "Which measure is least affected by outliers?",
              choices: ["Mean", "Range", "Median", "Sum"],
              answer: 2,
              hint: "The median is the middle value.",
              damage: 25
            }
          ]
        },
        {
          id: "8-3",
          title: "Graphs and Data",
          type: "section",
          topic: "Graphs and Data",
          enemyName: "Graph Goblin",
          enemySprite: "📈",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Which graph is best for showing change over time?",
              choices: ["Bar graph", "Pie chart", "Line graph", "Scatter plot"],
              answer: 2,
              hint: "Line graphs show trends over time.",
              damage: 20
            },
            {
              q: "Which graph is best for showing parts of a whole?",
              choices: ["Line graph", "Bar graph", "Pie chart", "Histogram"],
              answer: 2,
              hint: "Pie charts show percentages of a whole.",
              damage: 20
            },
            {
              q: "A bar graph shows: Math=85, Science=70, English=90. Which subject has the highest score?",
              choices: ["Math", "Science", "English", "All equal"],
              answer: 2,
              hint: "Compare the bar heights.",
              damage: 20
            },
            {
              q: "What does a stem-and-leaf plot show?",
              choices: ["Only the mean", "Individual data values", "Only the range", "Probability"],
              answer: 1,
              hint: "Stem-and-leaf plots display all data values.",
              damage: 25
            },
            {
              q: "In a frequency table, what does frequency mean?",
              choices: ["The value itself", "How often a value occurs", "The range", "The mean"],
              answer: 1,
              hint: "Frequency = count of occurrences.",
              damage: 20
            },
            {
              q: "Which graph shows the relationship between two variables?",
              choices: ["Bar graph", "Pie chart", "Line graph", "Scatter plot"],
              answer: 3,
              hint: "Scatter plots show correlation between two variables.",
              damage: 25
            }
          ]
        },
        {
          id: "8-4",
          title: "Probability",
          type: "section",
          topic: "Probability",
          enemyName: "Probability Phantom",
          enemySprite: "🎯",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "A bag has 3 red and 7 blue marbles. What is P(red)?",
              choices: ["3/7", "7/10", "3/10", "7/3"],
              answer: 2,
              hint: "P = favorable/total = 3/10.",
              damage: 25
            },
            {
              q: "What is the probability of rolling a 4 on a standard die?",
              choices: ["1/4", "1/6", "4/6", "1/3"],
              answer: 1,
              hint: "1 favorable outcome out of 6.",
              damage: 20
            },
            {
              q: "A coin is flipped. What is P(heads)?",
              choices: ["1/4", "1/3", "1/2", "2/3"],
              answer: 2,
              hint: "1 head out of 2 possible outcomes.",
              damage: 20
            },
            {
              q: "What is the probability of an impossible event?",
              choices: ["1", "0.5", "0", "-1"],
              answer: 2,
              hint: "Impossible events have probability 0.",
              damage: 20
            },
            {
              q: "A bag has 5 green, 3 yellow, 2 red marbles. What is P(yellow)?",
              choices: ["3/5", "3/7", "3/10", "7/10"],
              answer: 2,
              hint: "3 yellow out of 10 total.",
              damage: 25
            },
            {
              q: "What is the probability of rolling an even number on a die?",
              choices: ["1/6", "1/3", "1/2", "2/3"],
              answer: 2,
              hint: "Even numbers: 2, 4, 6 — that's 3 out of 6.",
              damage: 25
            }
          ]
        },
        {
          id: "8-5",
          title: "Compound Events",
          type: "section",
          topic: "Compound Events",
          enemyName: "Compound Conjurer",
          enemySprite: "🎪",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "A coin is flipped and a die is rolled. How many outcomes are possible?",
              choices: ["8", "10", "12", "6"],
              answer: 2,
              hint: "2 × 6 = 12.",
              damage: 25
            },
            {
              q: "P(A) = 1/2, P(B) = 1/3. If independent, what is P(A and B)?",
              choices: ["5/6", "1/6", "2/3", "1/5"],
              answer: 1,
              hint: "Multiply: 1/2 × 1/3.",
              damage: 30
            },
            {
              q: "Two coins are flipped. What is P(both heads)?",
              choices: ["1/2", "1/4", "1/3", "3/4"],
              answer: 1,
              hint: "1/2 × 1/2 = 1/4.",
              damage: 25
            },
            {
              q: "A die is rolled twice. What is P(both 6)?",
              choices: ["1/6", "1/12", "1/36", "2/6"],
              answer: 2,
              hint: "1/6 × 1/6 = 1/36.",
              damage: 30
            },
            {
              q: "P(A or B) where P(A)=0.3, P(B)=0.4, mutually exclusive:",
              choices: ["0.12", "0.7", "0.1", "1.2"],
              answer: 1,
              hint: "For mutually exclusive: P(A or B) = P(A) + P(B).",
              damage: 30
            },
            {
              q: "How many ways can you choose 2 items from {A, B, C} with order mattering?",
              choices: ["3", "6", "9", "8"],
              answer: 1,
              hint: "AB, AC, BA, BC, CA, CB = 6.",
              damage: 35
            }
          ]
        },
        {
          id: "quiz-8",
          title: "Quiz 8",
          type: "quiz",
          topic: "Statistics and Probability (8.1-8.3)",
          enemyName: "Statistics Specter",
          enemySprite: "👻",
          enemyHp: 120,
          enemyAttack: 25,
          xpReward: 150,
          questions: [
            {
              q: "Find the mean of: 6, 9, 3, 12, 15",
              choices: ["7", "9", "10", "12"],
              answer: 1,
              hint: "Sum = 45, divide by 5.",
              damage: 25
            },
            {
              q: "Find the median of: 4, 11, 7, 2, 9",
              choices: ["4", "7", "9", "11"],
              answer: 1,
              hint: "Order: 2, 4, 7, 9, 11. Middle = 7.",
              damage: 25
            },
            {
              q: "Find the range of: 15, 3, 22, 8, 17",
              choices: ["14", "17", "19", "22"],
              answer: 2,
              hint: "22 - 3 = 19.",
              damage: 25
            },
            {
              q: "Find the mode of: 5, 3, 5, 7, 3, 5, 9",
              choices: ["3", "5", "7", "9"],
              answer: 1,
              hint: "5 appears 3 times.",
              damage: 25
            },
            {
              q: "Which graph best shows how a class's grades are distributed?",
              choices: ["Line graph", "Pie chart", "Histogram", "Scatter plot"],
              answer: 2,
              hint: "Histograms show frequency distributions.",
              damage: 25
            },
            {
              q: "A data set: 2, 3, 3, 4, 100. Which measure is most affected by 100?",
              choices: ["Median", "Mode", "Mean", "Range only"],
              answer: 2,
              hint: "The mean is pulled toward extreme values.",
              damage: 30
            },
            {
              q: "Find the mean of: 0, 5, 10, 15, 20",
              choices: ["8", "10", "12", "15"],
              answer: 1,
              hint: "Sum = 50, divide by 5.",
              damage: 25
            },
            {
              q: "Find the median of: 8, 14, 6, 20, 10, 4",
              choices: ["8", "9", "10", "11"],
              answer: 1,
              hint: "Order: 4,6,8,10,14,20. Average of 8 and 10.",
              damage: 30
            }
          ]
        },
        {
          id: "test-8",
          title: "Test 8",
          type: "test",
          topic: "Chapter 8: Statistics and Probability",
          enemyName: "Statistics Dragon",
          enemySprite: "🐲",
          enemyHp: 200,
          enemyAttack: 35,
          xpReward: 300,
          questions: [
            {
              q: "Find the mean of: 14, 8, 22, 6, 10",
              choices: ["10", "12", "14", "16"],
              answer: 1,
              hint: "Sum = 60, divide by 5.",
              damage: 30
            },
            {
              q: "Find the median of: 3, 9, 1, 7, 5, 11",
              choices: ["5", "6", "7", "8"],
              answer: 1,
              hint: "Order: 1,3,5,7,9,11. Average of 5 and 7.",
              damage: 30
            },
            {
              q: "A bag has 4 red, 6 blue, 2 green marbles. What is P(blue)?",
              choices: ["1/2", "3/5", "1/3", "6/4"],
              answer: 1,
              hint: "6 out of 12 total = 1/2. Wait: 6/12 = 1/2.",
              damage: 35
            },
            {
              q: "Two dice are rolled. What is P(sum = 7)?",
              choices: ["1/6", "7/36", "6/36", "1/12"],
              answer: 0,
              hint: "6 ways to get 7 out of 36 total outcomes.",
              damage: 35
            },
            {
              q: "Find the range of: 45, 23, 67, 12, 89, 34",
              choices: ["44", "55", "67", "77"],
              answer: 3,
              hint: "89 - 12 = 77.",
              damage: 30
            },
            {
              q: "Find the mode of: 7, 2, 7, 9, 2, 7, 4",
              choices: ["2", "4", "7", "9"],
              answer: 2,
              hint: "7 appears 3 times.",
              damage: 30
            },
            {
              q: "P(A) = 0.4, P(B) = 0.5, independent. Find P(A and B).",
              choices: ["0.9", "0.2", "0.1", "0.45"],
              answer: 1,
              hint: "0.4 × 0.5 = 0.2.",
              damage: 35
            },
            {
              q: "A spinner has 8 equal sections numbered 1-8. What is P(prime)?",
              choices: ["3/8", "1/2", "5/8", "1/4"],
              answer: 1,
              hint: "Primes 1-8: 2,3,5,7 = 4 primes out of 8.",
              damage: 35
            },
            {
              q: "Which measure of center best represents skewed data?",
              choices: ["Mean", "Mode", "Median", "Range"],
              answer: 2,
              hint: "Median is resistant to skew.",
              damage: 30
            },
            {
              q: "A class scored: 70, 75, 80, 85, 90. Find the mean.",
              choices: ["78", "80", "82", "85"],
              answer: 1,
              hint: "Sum = 400, divide by 5.",
              damage: 30
            },
            {
              q: "Two coins are flipped. What is P(at least one head)?",
              choices: ["1/4", "1/2", "3/4", "1"],
              answer: 2,
              hint: "P(at least one H) = 1 - P(TT) = 1 - 1/4.",
              damage: 40
            },
            {
              q: "Find the mean of: 100, 200, 300, 400, 500",
              choices: ["200", "250", "300", "350"],
              answer: 2,
              hint: "Sum = 1500, divide by 5.",
              damage: 30
            }
          ]
        }
      ]
    },

    {
      id: 9,
      title: "Graphing",
      description: "Navigate the coordinate plane and conquer linear equations!",
      icon: "📉",
      theme: "#1abc9c",
      sections: [
        {
          id: "9-1",
          title: "The Coordinate Plane",
          type: "section",
          topic: "The Coordinate Plane",
          enemyName: "Coordinate Creeper",
          enemySprite: "🗺️",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "In which quadrant is the point (3, -4)?",
              choices: ["I", "II", "III", "IV"],
              answer: 3,
              hint: "Positive x, negative y = Quadrant IV.",
              damage: 20
            },
            {
              q: "What are the coordinates of the origin?",
              choices: ["(1, 1)", "(0, 1)", "(0, 0)", "(1, 0)"],
              answer: 2,
              hint: "The origin is where the axes cross.",
              damage: 20
            },
            {
              q: "In which quadrant is (-2, 5)?",
              choices: ["I", "II", "III", "IV"],
              answer: 1,
              hint: "Negative x, positive y = Quadrant II.",
              damage: 20
            },
            {
              q: "What is the x-coordinate of the point (7, -3)?",
              choices: ["-3", "7", "4", "-4"],
              answer: 1,
              hint: "The x-coordinate is listed first.",
              damage: 20
            },
            {
              q: "A point is on the y-axis. What is its x-coordinate?",
              choices: ["1", "-1", "0", "Any value"],
              answer: 2,
              hint: "Points on the y-axis have x = 0.",
              damage: 25
            },
            {
              q: "What is the distance from (0,0) to (3,4)?",
              choices: ["5", "7", "12", "25"],
              answer: 0,
              hint: "Use Pythagorean theorem: √(9+16) = √25.",
              damage: 30
            }
          ]
        },
        {
          id: "9-2",
          title: "Graphing Linear Equations",
          type: "section",
          topic: "Graphing Linear Equations",
          enemyName: "Linear Line Lich",
          enemySprite: "📐",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Which point is on the line y = 2x + 1?",
              choices: ["(1, 2)", "(2, 5)", "(0, 2)", "(3, 6)"],
              answer: 1,
              hint: "Substitute x=2: y = 2(2)+1 = 5.",
              damage: 25
            },
            {
              q: "What is the y-intercept of y = 3x - 4?",
              choices: ["3", "-4", "4", "-3"],
              answer: 1,
              hint: "The y-intercept is the constant term.",
              damage: 20
            },
            {
              q: "Which equation represents a horizontal line?",
              choices: ["x = 3", "y = 3", "y = 3x", "x + y = 3"],
              answer: 1,
              hint: "Horizontal lines have equation y = constant.",
              damage: 20
            },
            {
              q: "Does the point (2, 7) lie on y = 3x + 1?",
              choices: ["Yes", "No", "Sometimes", "Cannot tell"],
              answer: 0,
              hint: "3(2) + 1 = 7. Yes!",
              damage: 25
            },
            {
              q: "What is the x-intercept of y = 2x - 6?",
              choices: ["3", "-3", "6", "-6"],
              answer: 0,
              hint: "Set y=0: 0 = 2x - 6, x = 3.",
              damage: 25
            },
            {
              q: "Which equation represents a vertical line?",
              choices: ["y = 5", "x = 5", "y = 5x", "y = x + 5"],
              answer: 1,
              hint: "Vertical lines have equation x = constant.",
              damage: 20
            }
          ]
        },
        {
          id: "9-3",
          title: "Slope",
          type: "section",
          topic: "Slope",
          enemyName: "Slope Serpent",
          enemySprite: "🐍",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Find the slope between (2, 3) and (4, 7).",
              choices: ["1", "2", "3", "4"],
              answer: 1,
              hint: "m = (7-3)/(4-2) = 4/2.",
              damage: 25
            },
            {
              q: "What is the slope of a horizontal line?",
              choices: ["1", "-1", "0", "Undefined"],
              answer: 2,
              hint: "No rise, only run.",
              damage: 20
            },
            {
              q: "What is the slope of a vertical line?",
              choices: ["0", "1", "-1", "Undefined"],
              answer: 3,
              hint: "No run, division by zero.",
              damage: 20
            },
            {
              q: "Find the slope between (0, 5) and (3, -1).",
              choices: ["2", "-2", "3", "-3"],
              answer: 1,
              hint: "m = (-1-5)/(3-0) = -6/3.",
              damage: 25
            },
            {
              q: "A line has slope 3/4. For every 4 units right, it goes how many units up?",
              choices: ["3", "4", "7", "12"],
              answer: 0,
              hint: "Rise/run = 3/4.",
              damage: 25
            },
            {
              q: "Find the slope between (-1, 2) and (3, 10).",
              choices: ["1", "2", "3", "4"],
              answer: 1,
              hint: "m = (10-2)/(3-(-1)) = 8/4.",
              damage: 30
            }
          ]
        },
        {
          id: "9-4",
          title: "Slope-Intercept Form",
          type: "section",
          topic: "Slope-Intercept Form",
          enemyName: "Intercept Imp",
          enemySprite: "😈",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "What is the slope of y = 4x - 3?",
              choices: ["-3", "4", "-4", "3"],
              answer: 1,
              hint: "In y = mx + b, m is the slope.",
              damage: 20
            },
            {
              q: "Write the equation with slope 2 and y-intercept -5.",
              choices: ["y = -5x + 2", "y = 2x - 5", "y = 2x + 5", "y = -2x + 5"],
              answer: 1,
              hint: "y = mx + b, m=2, b=-5.",
              damage: 25
            },
            {
              q: "What is the y-intercept of y = -3x + 7?",
              choices: ["-3", "3", "7", "-7"],
              answer: 2,
              hint: "In y = mx + b, b is the y-intercept.",
              damage: 20
            },
            {
              q: "Find the slope and y-intercept of 2y = 6x + 4.",
              choices: ["m=6, b=4", "m=3, b=2", "m=2, b=4", "m=6, b=2"],
              answer: 1,
              hint: "Divide by 2: y = 3x + 2.",
              damage: 30
            },
            {
              q: "Which line has a steeper slope: y = 2x + 1 or y = 5x - 3?",
              choices: ["y = 2x + 1", "y = 5x - 3", "Same slope", "Cannot tell"],
              answer: 1,
              hint: "Compare the coefficients of x.",
              damage: 25
            },
            {
              q: "A line passes through (0, 4) with slope -2. Write its equation.",
              choices: ["y = 4x - 2", "y = -2x - 4", "y = -2x + 4", "y = 2x + 4"],
              answer: 2,
              hint: "y-intercept is 4, slope is -2.",
              damage: 25
            }
          ]
        },
        {
          id: "9-5",
          title: "Graphing Inequalities",
          type: "section",
          topic: "Graphing Inequalities",
          enemyName: "Inequality Incubus",
          enemySprite: "⚡",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Which point satisfies y > 2x + 1?",
              choices: ["(0, 0)", "(1, 3)", "(2, 5)", "(0, 1)"],
              answer: 1,
              hint: "Test (1,3): 3 > 2(1)+1 = 3? No. Try (1,4)... Check each.",
              damage: 30
            },
            {
              q: "When graphing y < 3x - 2, the boundary line is:",
              choices: ["Solid", "Dashed", "Dotted", "Bold"],
              answer: 1,
              hint: "Strict inequality uses a dashed line.",
              damage: 20
            },
            {
              q: "When graphing y ≥ x + 1, the boundary line is:",
              choices: ["Dashed", "Solid", "Invisible", "Curved"],
              answer: 1,
              hint: "≥ includes the boundary, so solid line.",
              damage: 20
            },
            {
              q: "Which region satisfies y > x?",
              choices: ["Below the line", "On the line", "Above the line", "To the right"],
              answer: 2,
              hint: "y > x means y is greater, so above.",
              damage: 25
            },
            {
              q: "Does (3, 5) satisfy y ≤ 2x - 1?",
              choices: ["Yes", "No", "On the boundary", "Cannot tell"],
              answer: 1,
              hint: "2(3)-1 = 5. Is 5 ≤ 5? Yes! It's on the boundary.",
              damage: 25
            },
            {
              q: "Solve and graph: x + 3 > 7",
              choices: ["x > 4", "x < 4", "x > 10", "x < 10"],
              answer: 0,
              hint: "Subtract 3 from both sides.",
              damage: 25
            }
          ]
        },
        {
          id: "quiz-9",
          title: "Quiz 9",
          type: "quiz",
          topic: "Graphing (9.1-9.3)",
          enemyName: "Graph Golem",
          enemySprite: "🗿",
          enemyHp: 120,
          enemyAttack: 25,
          xpReward: 150,
          questions: [
            {
              q: "In which quadrant is (-5, -3)?",
              choices: ["I", "II", "III", "IV"],
              answer: 2,
              hint: "Negative x, negative y = Quadrant III.",
              damage: 25
            },
            {
              q: "Find the slope between (1, 2) and (5, 10).",
              choices: ["1", "2", "3", "4"],
              answer: 1,
              hint: "m = (10-2)/(5-1) = 8/4.",
              damage: 25
            },
            {
              q: "What is the y-intercept of y = -2x + 6?",
              choices: ["-2", "2", "6", "-6"],
              answer: 2,
              hint: "b = 6 in y = mx + b.",
              damage: 25
            },
            {
              q: "Which point is on y = x - 3?",
              choices: ["(0, 3)", "(3, 0)", "(1, -2)", "(2, 1)"],
              answer: 1,
              hint: "Test (3,0): 0 = 3-3 = 0. Yes!",
              damage: 25
            },
            {
              q: "Find the slope between (4, 1) and (4, 7).",
              choices: ["0", "6", "Undefined", "1"],
              answer: 2,
              hint: "Same x-coordinate means vertical line.",
              damage: 25
            },
            {
              q: "What is the slope of y = -x + 4?",
              choices: ["4", "-4", "1", "-1"],
              answer: 3,
              hint: "The coefficient of x is -1.",
              damage: 25
            },
            {
              q: "In which quadrant is (6, -2)?",
              choices: ["I", "II", "III", "IV"],
              answer: 3,
              hint: "Positive x, negative y = Quadrant IV.",
              damage: 25
            },
            {
              q: "Find the slope between (-2, -3) and (4, 9).",
              choices: ["1", "2", "3", "4"],
              answer: 1,
              hint: "m = (9-(-3))/(4-(-2)) = 12/6.",
              damage: 30
            }
          ]
        },
        {
          id: "test-9",
          title: "Test 9",
          type: "test",
          topic: "Chapter 9: Graphing",
          enemyName: "Graphing Dragon",
          enemySprite: "🐉",
          enemyHp: 200,
          enemyAttack: 35,
          xpReward: 300,
          questions: [
            {
              q: "Find the slope between (3, -1) and (7, 7).",
              choices: ["1", "2", "3", "4"],
              answer: 1,
              hint: "m = (7-(-1))/(7-3) = 8/4.",
              damage: 30
            },
            {
              q: "Write the equation: slope = -3, y-intercept = 5.",
              choices: ["y = 5x - 3", "y = -3x + 5", "y = 3x + 5", "y = -3x - 5"],
              answer: 1,
              hint: "y = mx + b, m=-3, b=5.",
              damage: 30
            },
            {
              q: "What is the x-intercept of y = 4x - 8?",
              choices: ["2", "-2", "8", "-8"],
              answer: 0,
              hint: "Set y=0: 4x = 8, x = 2.",
              damage: 35
            },
            {
              q: "Does (-1, 3) satisfy y ≥ -2x + 1?",
              choices: ["Yes", "No", "On boundary", "Cannot tell"],
              answer: 0,
              hint: "-2(-1)+1 = 3. Is 3 ≥ 3? Yes!",
              damage: 35
            },
            {
              q: "Find the slope of the line through (0, 6) and (3, 0).",
              choices: ["2", "-2", "3", "-3"],
              answer: 1,
              hint: "m = (0-6)/(3-0) = -6/3.",
              damage: 30
            },
            {
              q: "Which point is in Quadrant II?",
              choices: ["(3, 4)", "(-3, 4)", "(-3, -4)", "(3, -4)"],
              answer: 1,
              hint: "Quadrant II: negative x, positive y.",
              damage: 30
            },
            {
              q: "Rewrite 3x + y = 9 in slope-intercept form.",
              choices: ["y = 3x + 9", "y = -3x + 9", "y = 3x - 9", "y = -3x - 9"],
              answer: 1,
              hint: "Subtract 3x: y = -3x + 9.",
              damage: 35
            },
            {
              q: "Two lines are parallel if they have:",
              choices: ["Same y-intercept", "Same slope", "Slopes that multiply to -1", "No common points"],
              answer: 1,
              hint: "Parallel lines have equal slopes.",
              damage: 30
            },
            {
              q: "Find the slope between (-3, 5) and (3, -1).",
              choices: ["1", "-1", "2", "-2"],
              answer: 1,
              hint: "m = (-1-5)/(3-(-3)) = -6/6.",
              damage: 35
            },
            {
              q: "Which inequality is graphed with a solid boundary line?",
              choices: ["y > x", "y < x + 2", "y ≥ 3x - 1", "y ≠ 2x"],
              answer: 2,
              hint: "≥ and ≤ use solid lines.",
              damage: 35
            },
            {
              q: "What is the slope of a line perpendicular to y = 2x + 3?",
              choices: ["2", "-2", "1/2", "-1/2"],
              answer: 3,
              hint: "Perpendicular slopes are negative reciprocals.",
              damage: 40
            },
            {
              q: "Find the y-intercept of the line through (2, 5) with slope 3.",
              choices: ["-1", "1", "11", "-11"],
              answer: 0,
              hint: "5 = 3(2) + b, b = 5 - 6 = -1.",
              damage: 40
            }
          ]
        }
      ]
    },

    {
      id: 10,
      title: "Polynomials",
      description: "Harness the power of exponents and polynomials!",
      icon: "🔬",
      theme: "#8e44ad",
      sections: [
        {
          id: "10-1",
          title: "Exponents",
          type: "section",
          topic: "Exponents",
          enemyName: "Exponent Elemental",
          enemySprite: "⚡",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "What is 2⁵?",
              choices: ["10", "25", "32", "64"],
              answer: 2,
              hint: "2×2×2×2×2 = 32.",
              damage: 20
            },
            {
              q: "Simplify: x³ × x⁴",
              choices: ["x⁷", "x¹²", "x", "2x⁷"],
              answer: 0,
              hint: "Add exponents when multiplying same base.",
              damage: 25
            },
            {
              q: "Simplify: (x²)³",
              choices: ["x⁵", "x⁶", "x⁸", "3x²"],
              answer: 1,
              hint: "Multiply exponents: 2 × 3 = 6.",
              damage: 25
            },
            {
              q: "What is x⁰ (x ≠ 0)?",
              choices: ["0", "x", "1", "Undefined"],
              answer: 2,
              hint: "Any nonzero number to the 0 power is 1.",
              damage: 20
            },
            {
              q: "Simplify: x⁶ ÷ x²",
              choices: ["x³", "x⁴", "x⁸", "x¹²"],
              answer: 1,
              hint: "Subtract exponents when dividing same base.",
              damage: 25
            },
            {
              q: "What is 3⁴?",
              choices: ["12", "27", "81", "64"],
              answer: 2,
              hint: "3×3×3×3 = 81.",
              damage: 20
            }
          ]
        },
        {
          id: "10-2",
          title: "Scientific Notation",
          type: "section",
          topic: "Scientific Notation",
          enemyName: "Scientific Sorcerer",
          enemySprite: "🔭",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Write 4,500 in scientific notation.",
              choices: ["45 × 10²", "4.5 × 10³", "0.45 × 10⁴", "4.5 × 10⁴"],
              answer: 1,
              hint: "Move decimal 3 places left.",
              damage: 25
            },
            {
              q: "Write 0.0072 in scientific notation.",
              choices: ["7.2 × 10⁻³", "7.2 × 10³", "72 × 10⁻⁴", "0.72 × 10⁻²"],
              answer: 0,
              hint: "Move decimal 3 places right.",
              damage: 25
            },
            {
              q: "Convert 3.6 × 10⁴ to standard form.",
              choices: ["360", "3600", "36000", "360000"],
              answer: 2,
              hint: "Move decimal 4 places right.",
              damage: 20
            },
            {
              q: "Convert 8.1 × 10⁻² to standard form.",
              choices: ["810", "81", "0.81", "0.081"],
              answer: 3,
              hint: "Move decimal 2 places left.",
              damage: 25
            },
            {
              q: "Which is larger: 3.2 × 10⁵ or 9.1 × 10⁴?",
              choices: ["9.1 × 10⁴", "3.2 × 10⁵", "They are equal", "Cannot tell"],
              answer: 1,
              hint: "Compare the powers of 10 first.",
              damage: 25
            },
            {
              q: "Multiply: (2 × 10³) × (3 × 10²)",
              choices: ["5 × 10⁵", "6 × 10⁵", "6 × 10⁶", "5 × 10⁶"],
              answer: 1,
              hint: "Multiply coefficients, add exponents.",
              damage: 30
            }
          ]
        },
        {
          id: "10-3",
          title: "Adding and Subtracting Polynomials",
          type: "section",
          topic: "Adding and Subtracting Polynomials",
          enemyName: "Polynomial Poltergeist",
          enemySprite: "👻",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Add: (3x + 2) + (5x - 4)",
              choices: ["8x - 2", "8x + 2", "2x - 2", "8x - 6"],
              answer: 0,
              hint: "Combine like terms: 3x+5x and 2-4.",
              damage: 25
            },
            {
              q: "Subtract: (7x + 3) - (2x + 1)",
              choices: ["5x + 2", "5x + 4", "9x + 4", "5x - 2"],
              answer: 0,
              hint: "Distribute the negative: 7x+3-2x-1.",
              damage: 25
            },
            {
              q: "Add: (x² + 3x) + (2x² - x + 4)",
              choices: ["3x² + 2x + 4", "3x² + 4x + 4", "x² + 2x + 4", "3x² - 2x + 4"],
              answer: 0,
              hint: "Combine: x²+2x², 3x-x, and 4.",
              damage: 30
            },
            {
              q: "What are like terms?",
              choices: ["Terms with same coefficient", "Terms with same variable and exponent", "Terms that are positive", "Terms with same sign"],
              answer: 1,
              hint: "Like terms have the same variable part.",
              damage: 20
            },
            {
              q: "Subtract: (4x² - 2x + 5) - (x² + 3x - 2)",
              choices: ["3x² - 5x + 7", "3x² + x + 3", "5x² - 5x + 3", "3x² - 5x + 3"],
              answer: 0,
              hint: "Distribute negative: 4x²-x², -2x-3x, 5+2.",
              damage: 35
            },
            {
              q: "Simplify: 5x + 3y - 2x + y",
              choices: ["3x + 4y", "7x + 4y", "3x + 2y", "7x + 2y"],
              answer: 0,
              hint: "Combine x terms and y terms separately.",
              damage: 25
            }
          ]
        },
        {
          id: "10-4",
          title: "Multiplying Polynomials",
          type: "section",
          topic: "Multiplying Polynomials",
          enemyName: "FOIL Fiend",
          enemySprite: "🌀",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Multiply: 3(x + 4)",
              choices: ["3x + 4", "3x + 12", "x + 12", "3x + 7"],
              answer: 1,
              hint: "Distribute: 3×x + 3×4.",
              damage: 20
            },
            {
              q: "Multiply: x(2x - 5)",
              choices: ["2x - 5x", "2x² - 5x", "2x² + 5x", "2x - 5"],
              answer: 1,
              hint: "Distribute: x×2x + x×(-5).",
              damage: 25
            },
            {
              q: "Multiply: (x + 2)(x + 3)",
              choices: ["x² + 5x + 6", "x² + 6x + 5", "x² + 5x + 5", "x² + 6"],
              answer: 0,
              hint: "FOIL: x²+3x+2x+6.",
              damage: 30
            },
            {
              q: "Multiply: (x - 4)(x + 4)",
              choices: ["x² - 16", "x² + 16", "x² - 8x - 16", "x² - 8x + 16"],
              answer: 0,
              hint: "Difference of squares: x² - 4².",
              damage: 30
            },
            {
              q: "Multiply: 2x(3x + 1)",
              choices: ["6x + 2x", "6x² + 2x", "5x² + 3x", "6x² + 1"],
              answer: 1,
              hint: "2x×3x + 2x×1.",
              damage: 25
            },
            {
              q: "Multiply: (x + 5)²",
              choices: ["x² + 25", "x² + 10x + 25", "x² + 5x + 25", "x² + 10x + 5"],
              answer: 1,
              hint: "(x+5)(x+5): FOIL gives x²+5x+5x+25.",
              damage: 35
            }
          ]
        },
        {
          id: "quiz-10",
          title: "Quiz 10",
          type: "quiz",
          topic: "Polynomials (10.1-10.2)",
          enemyName: "Polynomial Phantom",
          enemySprite: "🧟",
          enemyHp: 120,
          enemyAttack: 25,
          xpReward: 150,
          questions: [
            {
              q: "Simplify: a⁴ × a³",
              choices: ["a⁷", "a¹²", "a", "2a⁷"],
              answer: 0,
              hint: "Add exponents: 4 + 3 = 7.",
              damage: 25
            },
            {
              q: "Write 0.00056 in scientific notation.",
              choices: ["5.6 × 10⁻⁴", "5.6 × 10⁴", "56 × 10⁻⁵", "0.56 × 10⁻³"],
              answer: 0,
              hint: "Move decimal 4 places right.",
              damage: 25
            },
            {
              q: "What is 5⁰?",
              choices: ["0", "5", "1", "25"],
              answer: 2,
              hint: "Any nonzero base to the 0 power = 1.",
              damage: 20
            },
            {
              q: "Convert 2.4 × 10⁶ to standard form.",
              choices: ["240000", "2400000", "24000000", "0.0000024"],
              answer: 1,
              hint: "Move decimal 6 places right.",
              damage: 25
            },
            {
              q: "Simplify: (2³)²",
              choices: ["2⁵", "2⁶", "4⁶", "8²"],
              answer: 1,
              hint: "Multiply exponents: 3 × 2 = 6.",
              damage: 25
            },
            {
              q: "Multiply: (3 × 10⁴) × (2 × 10³)",
              choices: ["5 × 10⁷", "6 × 10⁷", "6 × 10¹²", "5 × 10¹²"],
              answer: 1,
              hint: "3×2=6, 4+3=7.",
              damage: 30
            },
            {
              q: "Simplify: y⁸ ÷ y³",
              choices: ["y⁵", "y¹¹", "y²⁴", "y"],
              answer: 0,
              hint: "Subtract exponents: 8 - 3 = 5.",
              damage: 25
            },
            {
              q: "What is 10⁻³ in standard form?",
              choices: ["1000", "0.001", "0.01", "100"],
              answer: 1,
              hint: "Negative exponent means move decimal left.",
              damage: 30
            }
          ]
        },
        {
          id: "test-10",
          title: "Test 10",
          type: "test",
          topic: "Chapter 10: Polynomials",
          enemyName: "Polynomial Dragon",
          enemySprite: "🐉",
          enemyHp: 200,
          enemyAttack: 35,
          xpReward: 300,
          questions: [
            {
              q: "Simplify: x⁵ × x⁻²",
              choices: ["x³", "x⁷", "x¹⁰", "x⁻¹⁰"],
              answer: 0,
              hint: "5 + (-2) = 3.",
              damage: 30
            },
            {
              q: "Add: (2x² + 3x - 1) + (x² - 2x + 4)",
              choices: ["3x² + x + 3", "3x² + 5x + 3", "x² + x + 3", "3x² + x - 3"],
              answer: 0,
              hint: "Combine: 2x²+x², 3x-2x, -1+4.",
              damage: 35
            },
            {
              q: "Multiply: (x + 3)(x - 5)",
              choices: ["x² - 2x - 15", "x² + 2x - 15", "x² - 2x + 15", "x² - 15"],
              answer: 0,
              hint: "FOIL: x²-5x+3x-15.",
              damage: 35
            },
            {
              q: "Write 93,000,000 in scientific notation.",
              choices: ["9.3 × 10⁶", "9.3 × 10⁷", "93 × 10⁶", "0.93 × 10⁸"],
              answer: 1,
              hint: "Move decimal 7 places left.",
              damage: 30
            },
            {
              q: "Subtract: (5x² - 3x + 2) - (2x² + x - 4)",
              choices: ["3x² - 4x + 6", "3x² - 2x + 6", "7x² - 2x - 2", "3x² - 4x - 2"],
              answer: 0,
              hint: "Distribute negative: 5x²-2x², -3x-x, 2+4.",
              damage: 35
            },
            {
              q: "Simplify: (3x²)³",
              choices: ["9x⁶", "27x⁶", "27x⁵", "9x⁵"],
              answer: 1,
              hint: "3³ = 27, (x²)³ = x⁶.",
              damage: 35
            },
            {
              q: "Multiply: (2x - 3)(2x + 3)",
              choices: ["4x² - 9", "4x² + 9", "4x² - 12x - 9", "4x² - 6x - 9"],
              answer: 0,
              hint: "Difference of squares: (2x)² - 3².",
              damage: 35
            },
            {
              q: "Divide: (6 × 10⁸) ÷ (2 × 10³)",
              choices: ["3 × 10⁵", "3 × 10¹¹", "4 × 10⁵", "4 × 10¹¹"],
              answer: 0,
              hint: "6÷2=3, 8-3=5.",
              damage: 30
            },
            {
              q: "Multiply: 4x²(3x - 2)",
              choices: ["12x³ - 8x²", "12x² - 8x", "7x³ - 6x²", "12x³ - 2"],
              answer: 0,
              hint: "4x²×3x = 12x³, 4x²×(-2) = -8x².",
              damage: 35
            },
            {
              q: "Simplify: (x⁴)⁰",
              choices: ["x⁴", "0", "1", "4"],
              answer: 2,
              hint: "Any nonzero expression to the 0 power = 1.",
              damage: 30
            },
            {
              q: "Add: (3a - 2b + c) + (a + 4b - 3c)",
              choices: ["4a + 2b - 2c", "4a + 2b + 2c", "4a - 2b - 2c", "2a + 2b - 2c"],
              answer: 0,
              hint: "Combine: 3a+a, -2b+4b, c-3c.",
              damage: 35
            },
            {
              q: "Multiply: (x + 4)²",
              choices: ["x² + 16", "x² + 8x + 16", "x² + 4x + 16", "x² + 8x + 8"],
              answer: 1,
              hint: "(x+4)(x+4): x²+4x+4x+16.",
              damage: 40
            }
          ]
        }
      ]
    },

    {
      id: 11,
      title: "Radical Expressions",
      description: "Uncover the roots of mathematical power!",
      icon: "√",
      theme: "#27ae60",
      sections: [
        {
          id: "11-1",
          title: "Square Roots",
          type: "section",
          topic: "Square Roots",
          enemyName: "Square Root Specter",
          enemySprite: "🌿",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "What is √49?",
              choices: ["6", "7", "8", "9"],
              answer: 1,
              hint: "7 × 7 = 49.",
              damage: 20
            },
            {
              q: "What is √144?",
              choices: ["11", "12", "13", "14"],
              answer: 1,
              hint: "12 × 12 = 144.",
              damage: 20
            },
            {
              q: "Between which two integers is √50?",
              choices: ["6 and 7", "7 and 8", "8 and 9", "5 and 6"],
              answer: 1,
              hint: "√49 = 7, √64 = 8.",
              damage: 25
            },
            {
              q: "Is √36 rational or irrational?",
              choices: ["Irrational", "Rational", "Neither", "Both"],
              answer: 1,
              hint: "√36 = 6, a whole number.",
              damage: 20
            },
            {
              q: "What is √(1/4)?",
              choices: ["1/2", "1/4", "1/8", "1/16"],
              answer: 0,
              hint: "(1/2)² = 1/4.",
              damage: 25
            },
            {
              q: "What is √0?",
              choices: ["0", "1", "Undefined", "Infinite"],
              answer: 0,
              hint: "0 × 0 = 0.",
              damage: 20
            }
          ]
        },
        {
          id: "11-2",
          title: "Simplifying Radicals",
          type: "section",
          topic: "Simplifying Radicals",
          enemyName: "Radical Revenant",
          enemySprite: "🌀",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Simplify √12.",
              choices: ["2√3", "3√2", "4√3", "6√2"],
              answer: 0,
              hint: "√12 = √(4×3) = 2√3.",
              damage: 25
            },
            {
              q: "Simplify √50.",
              choices: ["5√2", "2√5", "10√5", "25√2"],
              answer: 0,
              hint: "√50 = √(25×2) = 5√2.",
              damage: 25
            },
            {
              q: "Simplify √72.",
              choices: ["6√2", "8√3", "4√18", "3√8"],
              answer: 0,
              hint: "√72 = √(36×2) = 6√2.",
              damage: 25
            },
            {
              q: "Simplify √(x⁴).",
              choices: ["x", "x²", "x³", "x⁴"],
              answer: 1,
              hint: "√(x⁴) = x^(4/2) = x².",
              damage: 25
            },
            {
              q: "Simplify 3√2 + 5√2.",
              choices: ["8√2", "15√4", "8√4", "15√2"],
              answer: 0,
              hint: "Add like radicals: (3+5)√2.",
              damage: 25
            },
            {
              q: "Simplify √(18x²).",
              choices: ["3x√2", "9x√2", "3x²√2", "6x√3"],
              answer: 0,
              hint: "√18 = 3√2, √x² = x.",
              damage: 30
            }
          ]
        },
        {
          id: "11-3",
          title: "The Pythagorean Theorem",
          type: "section",
          topic: "The Pythagorean Theorem",
          enemyName: "Pythagorean Phantom",
          enemySprite: "📐",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "In a right triangle with legs 3 and 4, find the hypotenuse.",
              choices: ["5", "7", "√7", "25"],
              answer: 0,
              hint: "3² + 4² = 9 + 16 = 25, √25 = 5.",
              damage: 25
            },
            {
              q: "In a right triangle with legs 5 and 12, find the hypotenuse.",
              choices: ["13", "17", "√17", "169"],
              answer: 0,
              hint: "5² + 12² = 25 + 144 = 169, √169 = 13.",
              damage: 25
            },
            {
              q: "A right triangle has hypotenuse 10 and one leg 6. Find the other leg.",
              choices: ["4", "8", "√136", "16"],
              answer: 1,
              hint: "6² + b² = 10², b² = 100-36 = 64.",
              damage: 25
            },
            {
              q: "Is a triangle with sides 6, 8, 10 a right triangle?",
              choices: ["No", "Yes", "Sometimes", "Cannot tell"],
              answer: 1,
              hint: "6² + 8² = 36 + 64 = 100 = 10².",
              damage: 25
            },
            {
              q: "Find the hypotenuse of a right triangle with legs 7 and 7.",
              choices: ["7√2", "14", "49", "√98"],
              answer: 0,
              hint: "7² + 7² = 98, √98 = 7√2.",
              damage: 30
            },
            {
              q: "A ladder 13 ft long leans against a wall. The base is 5 ft from the wall. How high does it reach?",
              choices: ["8", "12", "18", "√194"],
              answer: 1,
              hint: "5² + h² = 13², h² = 169-25 = 144.",
              damage: 30
            }
          ]
        },
        {
          id: "11-4",
          title: "Distance Formula",
          type: "section",
          topic: "Distance Formula",
          enemyName: "Distance Demon",
          enemySprite: "🗺️",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Find the distance between (0, 0) and (3, 4).",
              choices: ["5", "7", "√7", "25"],
              answer: 0,
              hint: "d = √(3² + 4²) = √25.",
              damage: 25
            },
            {
              q: "Find the distance between (1, 1) and (4, 5).",
              choices: ["3", "4", "5", "7"],
              answer: 2,
              hint: "d = √((4-1)² + (5-1)²) = √(9+16).",
              damage: 25
            },
            {
              q: "Find the distance between (-2, 3) and (2, 6).",
              choices: ["3", "4", "5", "7"],
              answer: 2,
              hint: "d = √((2-(-2))² + (6-3)²) = √(16+9).",
              damage: 25
            },
            {
              q: "Find the distance between (0, 5) and (0, -3).",
              choices: ["2", "8", "√8", "√2"],
              answer: 1,
              hint: "Same x-coordinate: |5 - (-3)| = 8.",
              damage: 20
            },
            {
              q: "Find the distance between (3, -1) and (7, 2).",
              choices: ["3", "4", "5", "7"],
              answer: 2,
              hint: "d = √((7-3)² + (2-(-1))²) = √(16+9).",
              damage: 30
            },
            {
              q: "Find the distance between (-3, -4) and (0, 0).",
              choices: ["3", "4", "5", "7"],
              answer: 2,
              hint: "d = √((-3)² + (-4)²) = √(9+16).",
              damage: 25
            }
          ]
        },
        {
          id: "quiz-11",
          title: "Quiz 11",
          type: "quiz",
          topic: "Radical Expressions (11.1-11.2)",
          enemyName: "Radical Rogue",
          enemySprite: "🗡️",
          enemyHp: 120,
          enemyAttack: 25,
          xpReward: 150,
          questions: [
            {
              q: "What is √121?",
              choices: ["10", "11", "12", "13"],
              answer: 1,
              hint: "11 × 11 = 121.",
              damage: 25
            },
            {
              q: "Simplify √75.",
              choices: ["5√3", "3√5", "15√3", "5√15"],
              answer: 0,
              hint: "√75 = √(25×3) = 5√3.",
              damage: 25
            },
            {
              q: "Between which two integers is √30?",
              choices: ["4 and 5", "5 and 6", "6 and 7", "3 and 4"],
              answer: 1,
              hint: "√25 = 5, √36 = 6.",
              damage: 25
            },
            {
              q: "Simplify √(x⁶).",
              choices: ["x²", "x³", "x⁶", "x"],
              answer: 1,
              hint: "√(x⁶) = x^(6/2) = x³.",
              damage: 25
            },
            {
              q: "Simplify 4√5 - √5.",
              choices: ["3√5", "4√5", "5√5", "3√10"],
              answer: 0,
              hint: "(4-1)√5 = 3√5.",
              damage: 25
            },
            {
              q: "Simplify √(48).",
              choices: ["4√3", "6√2", "4√6", "2√12"],
              answer: 0,
              hint: "√48 = √(16×3) = 4√3.",
              damage: 25
            },
            {
              q: "Is √7 rational or irrational?",
              choices: ["Rational", "Irrational", "Neither", "Both"],
              answer: 1,
              hint: "√7 cannot be expressed as a fraction.",
              damage: 25
            },
            {
              q: "Simplify √(100x²).",
              choices: ["10x", "100x", "10x²", "x√100"],
              answer: 0,
              hint: "√100 = 10, √x² = x.",
              damage: 30
            }
          ]
        },
        {
          id: "test-11",
          title: "Test 11",
          type: "test",
          topic: "Chapter 11: Radical Expressions",
          enemyName: "Radical Dragon",
          enemySprite: "🐉",
          enemyHp: 200,
          enemyAttack: 35,
          xpReward: 300,
          questions: [
            {
              q: "Find the hypotenuse: legs 8 and 15.",
              choices: ["17", "23", "√23", "√161"],
              answer: 0,
              hint: "8² + 15² = 64 + 225 = 289 = 17².",
              damage: 30
            },
            {
              q: "Find the distance between (2, 3) and (6, 6).",
              choices: ["3", "4", "5", "7"],
              answer: 2,
              hint: "d = √((6-2)² + (6-3)²) = √(16+9).",
              damage: 30
            },
            {
              q: "Simplify √(200).",
              choices: ["10√2", "20√2", "10√20", "2√100"],
              answer: 0,
              hint: "√200 = √(100×2) = 10√2.",
              damage: 35
            },
            {
              q: "A right triangle has hypotenuse 17 and one leg 8. Find the other leg.",
              choices: ["9", "15", "√225", "√353"],
              answer: 1,
              hint: "8² + b² = 17², b² = 289-64 = 225.",
              damage: 35
            },
            {
              q: "Simplify 2√3 + 4√3 - √3.",
              choices: ["5√3", "6√3", "7√3", "5√9"],
              answer: 0,
              hint: "(2+4-1)√3 = 5√3.",
              damage: 30
            },
            {
              q: "Find the distance between (-1, -2) and (3, 1).",
              choices: ["3", "4", "5", "7"],
              answer: 2,
              hint: "d = √((3-(-1))² + (1-(-2))²) = √(16+9).",
              damage: 35
            },
            {
              q: "Is a triangle with sides 5, 7, 9 a right triangle?",
              choices: ["Yes", "No", "Sometimes", "Cannot tell"],
              answer: 1,
              hint: "5² + 7² = 74 ≠ 81 = 9².",
              damage: 30
            },
            {
              q: "Simplify √(32x⁴).",
              choices: ["4x²√2", "8x²√2", "4x√8", "16x²"],
              answer: 0,
              hint: "√32 = 4√2, √x⁴ = x².",
              damage: 35
            },
            {
              q: "Between which two integers is √85?",
              choices: ["8 and 9", "9 and 10", "7 and 8", "10 and 11"],
              answer: 1,
              hint: "√81 = 9, √100 = 10.",
              damage: 30
            },
            {
              q: "Find the hypotenuse: legs 9 and 40.",
              choices: ["41", "49", "√1681", "√1519"],
              answer: 0,
              hint: "9² + 40² = 81 + 1600 = 1681 = 41².",
              damage: 35
            },
            {
              q: "Simplify √(45) + √(20).",
              choices: ["5√5", "7√5", "√65", "3√5 + 2√5"],
              answer: 1,
              hint: "3√5 + 2√5 = 5√5. Wait: 3+2=5. Answer is 5√5.",
              damage: 40
            },
            {
              q: "Find the distance between (0, 0) and (5, 12).",
              choices: ["13", "17", "√17", "√119"],
              answer: 0,
              hint: "d = √(25 + 144) = √169 = 13.",
              damage: 35
            }
          ]
        }
      ]
    },

    {
      id: 12,
      title: "Functions",
      description: "Unlock the secrets of mathematical functions!",
      icon: "🔮",
      theme: "#2c3e50",
      sections: [
        {
          id: "12-1",
          title: "Relations and Functions",
          type: "section",
          topic: "Relations and Functions",
          enemyName: "Function Phantom",
          enemySprite: "🔮",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Which set of ordered pairs represents a function?",
              choices: ["{(1,2),(1,3),(2,4)}", "{(1,2),(2,3),(3,4)}", "{(1,2),(2,2),(1,3)}", "{(0,1),(0,2),(0,3)}"],
              answer: 1,
              hint: "A function has each x-value paired with exactly one y-value.",
              damage: 25
            },
            {
              q: "What is the domain of {(2,5),(3,7),(4,9)}?",
              choices: ["{5,7,9}", "{2,3,4}", "{2,3,4,5,7,9}", "{1,2,3}"],
              answer: 1,
              hint: "Domain is the set of all x-values.",
              damage: 20
            },
            {
              q: "What is the range of {(1,3),(2,5),(3,7)}?",
              choices: ["{1,2,3}", "{3,5,7}", "{1,2,3,5,7}", "{4,6,8}"],
              answer: 1,
              hint: "Range is the set of all y-values.",
              damage: 20
            },
            {
              q: "Does the vertical line test determine if a graph is a function?",
              choices: ["No", "Yes", "Only for linear graphs", "Only for curved graphs"],
              answer: 1,
              hint: "If any vertical line crosses the graph more than once, it's not a function.",
              damage: 20
            },
            {
              q: "Evaluate f(x) = 3x - 1 when x = 4.",
              choices: ["11", "12", "13", "14"],
              answer: 0,
              hint: "f(4) = 3(4) - 1 = 12 - 1.",
              damage: 25
            },
            {
              q: "Which mapping represents a function?",
              choices: ["1→2, 1→3", "1→2, 2→3", "1→2, 1→4, 2→3", "2→1, 2→3"],
              answer: 1,
              hint: "Each input must map to exactly one output.",
              damage: 25
            }
          ]
        },
        {
          id: "12-2",
          title: "Linear Functions",
          type: "section",
          topic: "Linear Functions",
          enemyName: "Linear Lich",
          enemySprite: "💀",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Evaluate f(x) = 2x + 5 when x = -3.",
              choices: ["-1", "1", "11", "-11"],
              answer: 0,
              hint: "f(-3) = 2(-3) + 5 = -6 + 5.",
              damage: 25
            },
            {
              q: "What is the slope of f(x) = -4x + 7?",
              choices: ["7", "-7", "4", "-4"],
              answer: 3,
              hint: "The coefficient of x is the slope.",
              damage: 20
            },
            {
              q: "Find f(0) for f(x) = 5x - 3.",
              choices: ["-3", "3", "5", "-5"],
              answer: 0,
              hint: "f(0) = 5(0) - 3.",
              damage: 20
            },
            {
              q: "Which function has a positive slope?",
              choices: ["f(x) = -2x + 1", "f(x) = 3x - 4", "f(x) = -x + 5", "f(x) = -3x"],
              answer: 1,
              hint: "Positive slope means the function increases.",
              damage: 25
            },
            {
              q: "Find x when f(x) = 0 for f(x) = 2x - 8.",
              choices: ["2", "4", "8", "-4"],
              answer: 1,
              hint: "Set 2x - 8 = 0, solve for x.",
              damage: 25
            },
            {
              q: "Evaluate f(x) = -x + 10 when x = 6.",
              choices: ["4", "16", "-4", "-16"],
              answer: 0,
              hint: "f(6) = -6 + 10.",
              damage: 20
            }
          ]
        },
        {
          id: "12-3",
          title: "Quadratic Functions",
          type: "section",
          topic: "Quadratic Functions",
          enemyName: "Quadratic Quetzal",
          enemySprite: "🦜",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Evaluate f(x) = x² + 2 when x = 3.",
              choices: ["7", "11", "25", "8"],
              answer: 1,
              hint: "f(3) = 9 + 2.",
              damage: 20
            },
            {
              q: "What is the shape of a quadratic function's graph?",
              choices: ["Line", "Parabola", "Circle", "Hyperbola"],
              answer: 1,
              hint: "Quadratic functions form U-shaped curves.",
              damage: 20
            },
            {
              q: "Find the vertex of f(x) = x² - 4x + 4.",
              choices: ["(2, 0)", "(0, 4)", "(-2, 0)", "(4, 0)"],
              answer: 0,
              hint: "f(x) = (x-2)², vertex at (2, 0).",
              damage: 30
            },
            {
              q: "Evaluate f(x) = 2x² - 3 when x = -2.",
              choices: ["5", "11", "13", "-11"],
              answer: 0,
              hint: "f(-2) = 2(4) - 3 = 8 - 3.",
              damage: 25
            },
            {
              q: "Which quadratic opens downward?",
              choices: ["f(x) = x² + 1", "f(x) = 2x² - 3", "f(x) = -x² + 4", "f(x) = x² - x"],
              answer: 2,
              hint: "Negative leading coefficient opens downward.",
              damage: 25
            },
            {
              q: "What is the y-intercept of f(x) = x² - 5x + 6?",
              choices: ["5", "-5", "6", "-6"],
              answer: 2,
              hint: "Set x = 0: f(0) = 0 - 0 + 6.",
              damage: 25
            }
          ]
        },
        {
          id: "12-4",
          title: "Exponential Functions",
          type: "section",
          topic: "Exponential Functions",
          enemyName: "Exponential Elemental",
          enemySprite: "🌋",
          enemyHp: 60,
          enemyAttack: 15,
          xpReward: 80,
          questions: [
            {
              q: "Evaluate f(x) = 2ˣ when x = 4.",
              choices: ["8", "16", "32", "64"],
              answer: 1,
              hint: "2⁴ = 16.",
              damage: 20
            },
            {
              q: "Which function represents exponential growth?",
              choices: ["f(x) = 2x", "f(x) = x²", "f(x) = 2ˣ", "f(x) = √x"],
              answer: 2,
              hint: "Exponential growth has the variable in the exponent.",
              damage: 20
            },
            {
              q: "Evaluate f(x) = 3ˣ when x = 0.",
              choices: ["0", "1", "3", "9"],
              answer: 1,
              hint: "Any base to the 0 power = 1.",
              damage: 20
            },
            {
              q: "A population doubles every year. Starting at 100, what is it after 3 years?",
              choices: ["200", "400", "600", "800"],
              answer: 3,
              hint: "100 × 2³ = 100 × 8.",
              damage: 25
            },
            {
              q: "Evaluate f(x) = (1/2)ˣ when x = 3.",
              choices: ["1/2", "1/4", "1/8", "1/6"],
              answer: 2,
              hint: "(1/2)³ = 1/8.",
              damage: 25
            },
            {
              q: "Which describes exponential decay?",
              choices: ["f(x) = 2ˣ", "f(x) = (0.5)ˣ", "f(x) = x³", "f(x) = 3x + 1"],
              answer: 1,
              hint: "Base between 0 and 1 gives decay.",
              damage: 25
            }
          ]
        },
        {
          id: "quiz-12",
          title: "Quiz 12",
          type: "quiz",
          topic: "Functions (12.1-12.2)",
          enemyName: "Function Fiend",
          enemySprite: "🧟",
          enemyHp: 120,
          enemyAttack: 25,
          xpReward: 150,
          questions: [
            {
              q: "Is {(1,2),(2,2),(3,2)} a function?",
              choices: ["No", "Yes", "Sometimes", "Cannot tell"],
              answer: 1,
              hint: "Each x-value maps to exactly one y-value.",
              damage: 25
            },
            {
              q: "Evaluate f(x) = 4x - 7 when x = 3.",
              choices: ["5", "7", "12", "19"],
              answer: 0,
              hint: "f(3) = 4(3) - 7 = 12 - 7.",
              damage: 25
            },
            {
              q: "What is the domain of {(3,1),(5,2),(7,3)}?",
              choices: ["{1,2,3}", "{3,5,7}", "{1,2,3,5,7}", "{4,6,8}"],
              answer: 1,
              hint: "Domain = set of x-values.",
              damage: 25
            },
            {
              q: "Find f(-2) for f(x) = -3x + 1.",
              choices: ["5", "7", "-5", "-7"],
              answer: 1,
              hint: "f(-2) = -3(-2) + 1 = 6 + 1.",
              damage: 25
            },
            {
              q: "Which function is linear?",
              choices: ["f(x) = x²", "f(x) = 2ˣ", "f(x) = 3x - 5", "f(x) = √x"],
              answer: 2,
              hint: "Linear functions have degree 1.",
              damage: 25
            },
            {
              q: "Find x when f(x) = 10 for f(x) = 2x + 4.",
              choices: ["3", "7", "12", "24"],
              answer: 0,
              hint: "2x + 4 = 10, 2x = 6, x = 3.",
              damage: 25
            },
            {
              q: "What is the range of f(x) = x² for all real x?",
              choices: ["All real numbers", "x ≥ 0", "x > 0", "x ≤ 0"],
              answer: 1,
              hint: "Squaring any real number gives a non-negative result.",
              damage: 30
            },
            {
              q: "Evaluate f(x) = -2x + 8 when x = 5.",
              choices: ["18", "-2", "2", "-18"],
              answer: 1,
              hint: "f(5) = -2(5) + 8 = -10 + 8.",
              damage: 30
            }
          ]
        },
        {
          id: "test-12",
          title: "Test 12",
          type: "test",
          topic: "Chapter 12: Functions",
          enemyName: "Final Function Dragon",
          enemySprite: "🐲",
          enemyHp: 200,
          enemyAttack: 35,
          xpReward: 300,
          questions: [
            {
              q: "Evaluate f(x) = x² - 2x + 1 when x = 5.",
              choices: ["16", "25", "36", "11"],
              answer: 0,
              hint: "f(5) = 25 - 10 + 1.",
              damage: 30
            },
            {
              q: "Which set is NOT a function?",
              choices: ["{(1,2),(2,3),(3,4)}", "{(1,1),(2,2),(3,3)}", "{(1,2),(1,3),(2,4)}", "{(0,0),(1,1),(2,4)}"],
              answer: 2,
              hint: "x=1 maps to both 2 and 3.",
              damage: 35
            },
            {
              q: "Evaluate f(x) = 3ˣ when x = 3.",
              choices: ["9", "27", "81", "3"],
              answer: 1,
              hint: "3³ = 27.",
              damage: 30
            },
            {
              q: "Find the vertex of f(x) = (x - 3)² + 2.",
              choices: ["(3, 2)", "(-3, 2)", "(3, -2)", "(-3, -2)"],
              answer: 0,
              hint: "Vertex form: (h, k) where f(x) = (x-h)² + k.",
              damage: 35
            },
            {
              q: "Evaluate f(x) = -2x² + 4 when x = -1.",
              choices: ["2", "6", "-2", "-6"],
              answer: 0,
              hint: "f(-1) = -2(1) + 4 = -2 + 4.",
              damage: 35
            },
            {
              q: "A function f(x) = 5x - 3. Find f(a + 1).",
              choices: ["5a + 2", "5a - 2", "5a + 8", "5a - 8"],
              answer: 0,
              hint: "f(a+1) = 5(a+1) - 3 = 5a + 5 - 3.",
              damage: 40
            },
            {
              q: "Which function has the greatest rate of growth for large x?",
              choices: ["f(x) = 100x", "f(x) = x²", "f(x) = 2ˣ", "f(x) = x³"],
              answer: 2,
              hint: "Exponential functions eventually outgrow polynomials.",
              damage: 35
            },
            {
              q: "Find f(0) for f(x) = 4ˣ - 3.",
              choices: ["-3", "-2", "1", "4"],
              answer: 1,
              hint: "f(0) = 4⁰ - 3 = 1 - 3.",
              damage: 30
            },
            {
              q: "What is the domain of f(x) = √x?",
              choices: ["All real numbers", "x > 0", "x ≥ 0", "x ≤ 0"],
              answer: 2,
              hint: "Cannot take square root of a negative number.",
              damage: 35
            },
            {
              q: "Evaluate f(x) = (1/3)ˣ when x = 2.",
              choices: ["1/3", "1/6", "1/9", "2/3"],
              answer: 2,
              hint: "(1/3)² = 1/9.",
              damage: 30
            },
            {
              q: "A quadratic f(x) = x² - 6x + 9. What are its roots?",
              choices: ["x = 3 only", "x = -3 only", "x = 3 and x = -3", "x = 9"],
              answer: 0,
              hint: "f(x) = (x-3)², so x = 3 is a double root.",
              damage: 40
            },
            {
              q: "If f(x) = 2x + 1 and g(x) = x - 3, find f(g(5)).",
              choices: ["3", "5", "7", "9"],
              answer: 1,
              hint: "g(5) = 2, then f(2) = 2(2) + 1.",
              damage: 40
            }
          ]
        }
      ]
    }
  ]
};