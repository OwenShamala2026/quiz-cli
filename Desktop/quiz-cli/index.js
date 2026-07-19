const readline = require('readline');
const questions = require('./questions');

// Setup CLI input/output
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Game state
let currentQuestionIndex = 0;
let userScore = 0;
const QUESTION_TIME_LIMIT = 10; // seconds per question
let questionTimer;

/**
 * Starts the trivia game
 */
function startGame() {
  console.log("=== Welcome to JS Trivia CLI ===");
  console.log(`You have ${QUESTION_TIME_LIMIT} seconds per question.\n`);
  askQuestion();
}

/**
 * Displays current question and starts timer
 */
function askQuestion() {
  if (currentQuestionIndex >= questions.length) {
    endGame();
    return;
  }

  const currentQ = questions[currentQuestionIndex];
  console.log(`\nQuestion ${currentQuestionIndex + 1}: ${currentQ.question}`);
  
  currentQ.choices.forEach((choice, index) => {
    console.log(`${index + 1}. ${choice}`);
  });

  let timeLeft = QUESTION_TIME_LIMIT;
  process.stdout.write(`Time left: ${timeLeft}s `);
  
  questionTimer = setInterval(() => {
    timeLeft--;
    process.stdout.write(`\rTime left: ${timeLeft}s `);
    
    if (timeLeft <= 0) {
      clearInterval(questionTimer);
      console.log("\nTime's up!");
      currentQuestionIndex++;
      askQuestion();
    }
  }, 1000);

  rl.question('Your answer (1-4): ', (userInput) => {
    clearInterval(questionTimer);
    process.stdout.write('\n')
    validateAnswer(userInput);
  });
}

/**
 * Validates user answer and provides feedback
 */
function validateAnswer(userInput) {
  const currentQ = questions[currentQuestionIndex];
  const userAnswer = parseInt(userInput) - 1;
  
  if (isNaN(userAnswer) || userAnswer < 0 || userAnswer >= currentQ.choices.length) {
    console.log("Invalid input! Please enter 1-4. No points awarded.");
  } else if (userAnswer === currentQ.answer) {
    userScore++;
    console.log("Correct! +1 point");
  } else {
    console.log(`Incorrect. Correct answer: ${currentQ.choices[currentQ.answer]}`);
  }
  
  console.log(`Current score: ${userScore}/${currentQuestionIndex + 1}`);
  currentQuestionIndex++;
  askQuestion();
}

/**
 * Ends game and displays final results
 */
function endGame() {
  console.log("\n=== Game Over ===");
  console.log(`Final Score: ${userScore}/${questions.length}`);
  console.log(`Percentage: ${((userScore / questions.length) * 100).toFixed(1)}%`);
  rl.close();
}

rl.on('SIGINT', () => {
  console.log("\nGame ended early.");
  rl.close();
});

startGame();