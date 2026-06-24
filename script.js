// OBJECT + ARRAY (data structure requirement)
const quiz = [
  { question: "JavaScript is a programming language?", answer: true },
  { question: "CSS is used for logic building?", answer: false },
  { question: "HTML structures web pages?", answer: true },
  { question: "JS runs only in browser?", answer: false }
];

// STATE VARIABLES (important for exams)
let index = 0;
let correct = 0;
let wrong = 0;

// DOM elements
const questionEl = document.getElementById("question");
const resultEl = document.getElementById("result");
const scoreBoard = document.getElementById("scoreBoard");

const trueBtn = document.getElementById("trueBtn");
const falseBtn = document.getElementById("falseBtn");

// load first question
loadQuestion();
updateScore();

function loadQuestion() {
  if (index < quiz.length) {
    questionEl.innerText = quiz[index].question;
  } else {
    showFinalResult();
  }
}

// EVENT HANDLING (required)
trueBtn.addEventListener("click", function () {
  checkAnswer(true);
});

falseBtn.addEventListener("click", function () {
  checkAnswer(false);
});

// CORE LOGIC
function checkAnswer(userAnswer) {
  if (index >= quiz.length) return;

  if (userAnswer === quiz[index].answer) {
    correct++;
    resultEl.innerText = "Correct ✔";
  } else {
    wrong++;
    resultEl.innerText = "Wrong ✖";
  }

  index++;
  updateScore();
  loadQuestion();
}

// LIVE SCORE UPDATE (IMPORTANT REQUIREMENT)
function updateScore() {
  scoreBoard.innerText =
    `Score → Correct: ${correct} | Wrong: ${wrong} | Total: ${quiz.length}`;
}

// FINAL SCREEN
function showFinalResult() {
  questionEl.innerText = "Quiz Finished!";
  resultEl.innerText = `Final Score: ${correct}/${quiz.length}`;

  trueBtn.disabled = true;
  falseBtn.disabled = true;
}