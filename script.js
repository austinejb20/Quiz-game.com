// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
    {
        question: "What is the capital of France?",
        answers: [
            { text: "London", correct: false },
            { text: "Berlin", correct: false },
            { text: "Paris", correct: true },
            { text: "Madrid", correct: false },
        ],
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers: [
            { text: "Venus", correct: false },
            { text: "Mars", correct: true },
            { text: "Jupiter", correct: false },
            { text: "Saturn", correct: false },
        ],
    },
    {
        question: "What is the largest ocean on Earth?",
        answers: [
            { text: "Atlantic Ocean", correct: false },
            { text: "Indian Ocean", correct: false },
            { text: "Arctic Ocean", correct: false },
            { text: "Pacific Ocean", correct: true },
        ],
    },
    {
        question: "Which of these is NOT a programming language?",
        answers: [
            { text: "Java", correct: false },
            { text: "Python", correct: false },
            { text: "Banana", correct: true },
            { text: "JavaScript", correct: false },
        ],
    },
    {
        question: "What is the chemical symbol for gold?",
        answers: [
            { text: "Go", correct: false },
            { text: "Gd", correct: false },
            { text: "Au", correct: true },
            { text: "Ag", correct: false },
        ],
    },
];

// VARIABLES
let currentQuestion = 0;
let score = 0;
const totalQuestions = questions.length;

// Start Quiz
function startQuiz() {
  currentQuestion = 0;
  score = 0;
  startScreen.classList.add('hide');
  quizScreen.classList.remove('hide');
  resultScreen.classList.add('hide');
  showQuestion();
  updateProgress();
}

// Show Question
function showQuestion() {
  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  
  answersEl.innerHTML = '';
  q.answers.forEach((answer, index) => {
    const btn = document.createElement('button');
    btn.className = 'answer-btn';
    btn.textContent = answer.text;
    btn.onclick = () => checkAnswer(index, btn);
    answersEl.appendChild(btn);
  });
}

// Check Answer
function checkAnswer(selectedIndex, btn) {
  const q = questions[currentQuestion];
  const allBtns = document.querySelectorAll('.answer-btn');
  
  allBtns.forEach(b => b.disabled = true);
  
  if (q.answers[selectedIndex].correct) {
    btn.classList.add('correct');
    score++;
  } else {
    btn.classList.add('wrong');
    q.answers.forEach((ans, idx) => {
      if (ans.correct) {
        allBtns[idx].classList.add('correct');
      }
    });
  }
  
  setTimeout(() => {
    currentQuestion++;
    if (currentQuestion < questions.length) {
      showQuestion();
      updateProgress();
    } else {
      showResult();
    }
  }, 1500);
}

// Update Progress Bar
function updateProgress() {
  const percent = ((currentQuestion + 1) / totalQuestions) * 100;
  progressBar.style.width = percent + '%';
  progressText.textContent = `Question ${currentQuestion + 1} of ${totalQuestions}`;
}

// Show Result
function showResult() {
  quizScreen.classList.add('hide');
  resultScreen.classList.remove('hide');
  progressBar.style.width = '100%';
  progressText.textContent = 'Quiz Complete!';
  
  scoreEl.textContent = `${score} / ${totalQuestions}`;
  
  let message = '';
  const percent = (score / totalQuestions) * 100;
  
  if (percent === 100) message = 'Perfect! You are a genius!';
  else if (percent >= 80) message = 'Great job! Almost perfect!';
  else if (percent >= 60) message = 'Good effort! Keep learning!';
  else if (percent >= 40) message = 'Not bad! Room for improvement!';
  else message = 'Keep practicing! You will get better!';
  
  messageEl.textContent = message;
}

// Restart Quiz
function restartQuiz() {
  startQuiz();
}
