// DOM ELEMENTS 

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');
const scoreEl = document.getElementById('score');
const messageEl = document.getElementById('message');

// QUIZ DATA 

const questions = [
  {
    question: "Which country has the most time zones?",
    answers: [
      { text: "Russia", correct: false },
      { text: "United States", correct: false },
      { text: "France", correct: true },
      { text: "China", correct: false }
    ]
  },
  {
    question: "Which country has the largest population in the world as of 2026?",
    answers: [
      { text: "India", correct: true },
      { text: "China", correct: false },
      { text: "United States", correct: false },
      { text: "Indonesia", correct: false }
    ]
  },
  {
    question: "Who is known as the father of genetics?",
    answers: [
      { text: "Gregor Mendel", correct: true },
      { text: "Charles Darwin", correct: false },
      { text: "Louis Pasteur", correct: false },
      { text: "Rosalind Franklin", correct: false }
    ]
  },
  {
    question: "What is the smallest country in the world by land area?",
    answers: [
      { text: "Monaco", correct: false },
      { text: "San Marino", correct: false },
      { text: "Vatican City", correct: true },
      { text: "Liechtenstein", correct: false }
    ]
  },
  {
    question: "What is the longest river in the world?",
    answers: [
      { text: "Amazon River", correct: false },
      { text: "Nile River", correct: true },
      { text: "Yangtze River", correct: false },
      { text: "Mississippi River", correct: false }
    ]
  },
  {
    question: "In computer science, what does 'O(log n)' represent?",
    answers: [
      { text: "Linear time complexity", correct: false },
      { text: "Logarithmic time complexity", correct: true },
      { text: "Exponential time complexity", correct: false },
      { text: "Constant time complexity", correct: false }
    ]
  },
  {
    question: "What is the capital city of Australia?",
    answers: [
      { text: "Sydney", correct: false },
      { text: "Melbourne", correct: false },
      { text: "Canberra", correct: true },
      { text: "Brisbane", correct: false }
    ]
  },
  {
    question: "A plane crashes on the border of the USA and Canada. Where are the survivors buried?",
    answers: [
      { text: "USA", correct: false },
      { text: "Canada", correct: false },
      { text: "On the border", correct: false },
      { text: "Nowhere—they survived", correct: true }
    ]
  },
  {
    question: "Which planet in our solar system rotates clockwise?",
    answers: [
      { text: "Mars", correct: false },
      { text: "Jupiter", correct: false },
      { text: "Venus", correct: true },
      { text: "Saturn", correct: false }
    ]
  },
  {
    question: "I have cities but no houses, forests but no trees, and rivers but no water. What am I?",
    answers: [
      { text: "An atlas", correct: false },
      { text: "A globe", correct: false },
      { text: "A map", correct: true },
      { text: "A GPS", correct: false }
    ]
  },
  {
    question: "What is the value of Pi (π) to 5 decimal places?",
    answers: [
      { text: "3.14159", correct: true },
      { text: "3.14169", correct: false },
      { text: "3.14149", correct: false },
      { text: "3.14195", correct: false }
    ]
  },
  {
    question: "Who wrote 'One Hundred Years of Solitude'?",
    answers: [
      { text: "Mario Vargas Llosa", correct: false },
      { text: "Jorge Luis Borges", correct: false },
      { text: "Gabriel García Márquez", correct: true },
      { text: "Pablo Neruda", correct: false }
    ]
  },
  {
    question: "What is the speed of light in vacuum (approximate)?",
    answers: [
      { text: "300,000 km/s", correct: true },
      { text: "150,000 km/s", correct: false },
      { text: "450,000 km/s", correct: false },
      { text: "200,000 km/s", correct: false }
    ]
  },
  {
    question: "Which ancient wonder of the world still stands today?",
    answers: [
      { text: "Colossus of Rhodes", correct: false },
      { text: "Lighthouse of Alexandria", correct: false },
      { text: "Great Pyramid of Giza", correct: true },
      { text: "Hanging Gardens of Babylon", correct: false }
    ]
  },
  {
    question: "Who wrote the epic novel 'The Name of the Rose'?",
    answers: [
      { text: "Umberto Eco", correct: true },
      { text: "Italo Calvino", correct: false },
      { text: "José Saramago", correct: false },
      { text: "Milan Kundera", correct: false }
    ]
  },
  {
    question: "Which novel features the fictional African country of Kangan?",
    answers: [
      { text: "Anthills of the Savannah", correct: true },
      { text: "Things Fall Apart", correct: false },
      { text: "Half of a Yellow Sun", correct: false },
      { text: "Petals of Blood", correct: false }
    ]
  },
  {
    question: "What is the only continent through which all lines of longitude pass?",
    answers: [
      { text: "Asia", correct: false },
      { text: "Africa", correct: false },
      { text: "Antarctica", correct: true },
      { text: "Europe", correct: false }
    ]
  },
  {
    question: "Which planet has the shortest day in our solar system?",
    answers: [
      { text: "Mars", correct: false },
      { text: "Saturn", correct: false },
      { text: "Jupiter", correct: true },
      { text: "Mercury", correct: false }
    ]
  },
  {
    question: "Which mathematician proved Fermat's Last Theorem?",
    answers: [
      { text: "Andrew Wiles", correct: true },
      { text: "Isaac Newton", correct: false },
      { text: "Leonhard Euler", correct: false },
      { text: "Carl Gauss", correct: false }
    ]
  },
  {
    question: "Which blood type is known as the universal plasma donor?",
    answers: [
      { text: "O-", correct: false },
      { text: "AB", correct: true },
      { text: "A+", correct: false },
      { text: "B-", correct: false }
    ]
  },
  {
    question: "Which programming language was created by Brendan Eich in just 10 days?",
    answers: [
      { text: "Python", correct: false },
      { text: "Java", correct: false },
      { text: "JavaScript", correct: true },
      { text: "Ruby", correct: false }
    ]
  },
  {
    question: "Who wrote the novel 'The Brothers Karamazov'?",
    answers: [
      { text: "Leo Tolstoy", correct: false },
      { text: "Fyodor Dostoevsky", correct: true },
      { text: "Anton Chekhov", correct: false },
      { text: "Franz Kafka", correct: false }
    ]
  },
  {
    question: "Which gas makes up about 78% of Earth's atmosphere?",
    answers: [
      { text: "Oxygen", correct: false },
      { text: "Nitrogen", correct: true },
      { text: "Argon", correct: false },
      { text: "Carbon Dioxide", correct: false }
    ]
  },
  {
    question: "Who invented the World Wide Web?",
    answers: [
      { text: "Tim Berners-Lee", correct: true },
      { text: "Bill Gates", correct: false },
      { text: "Steve Jobs", correct: false },
      { text: "Vint Cerf", correct: false }
    ]
  },
  {
    question: "Who invented the telephone?",
    answers: [
      { text: "Alexander Graham Bell", correct: true },
      { text: "Thomas Edison", correct: false },
      { text: "Nikola Tesla", correct: false },
      { text: "Guglielmo Marconi", correct: false }
    ]
  },
  {
    question: "Which scientist discovered radioactivity?",
    answers: [
      { text: "Henri Becquerel", correct: true },
      { text: "Marie Curie", correct: false },
      { text: "Pierre Curie", correct: false },
      { text: "Ernest Rutherford", correct: false }
    ]
  },
  {
    question: "Who proposed the three laws of motion?",
    answers: [
      { text: "Isaac Newton", correct: true },
      { text: "Albert Einstein", correct: false },
      { text: "Galileo Galilei", correct: false },
      { text: "Johannes Kepler", correct: false }
    ]
  },
  {
    question: "Who invented alternating current (AC) power systems?",
    answers: [
      { text: "Nikola Tesla", correct: true },
      { text: "Thomas Edison", correct: false },
      { text: "Michael Faraday", correct: false },
      { text: "James Watt", correct: false }
    ]
  },
  {
    question: "Who developed the first successful smallpox vaccine?",
    answers: [
      { text: "Edward Jenner", correct: true },
      { text: "Louis Pasteur", correct: false },
      { text: "Alexander Fleming", correct: false },
      { text: "Robert Koch", correct: false }
    ]
  },
  {
    question: "Which scientist discovered the electron?",
    answers: [
      { text: "J. J. Thomson", correct: true },
      { text: "Ernest Rutherford", correct: false },
      { text: "Niels Bohr", correct: false },
      { text: "James Chadwick", correct: false }
    ]
  },
  {
    question: "Who discovered penicillin?",
    answers: [
      { text: "Alexander Fleming", correct: true },
      { text: "Louis Pasteur", correct: false },
      { text: "Joseph Lister", correct: false },
      { text: "Gregor Mendel", correct: false }
    ]
  },
  {
    question: "Which scientist discovered the neutron?",
    answers: [
      { text: "James Chadwick", correct: true },
      { text: "Niels Bohr", correct: false },
      { text: "J. J. Thomson", correct: false },
      { text: "Ernest Rutherford", correct: false }
    ]
  },
  {
    question: "Who is known as the father of modern computer science?",
    answers: [
      { text: "Alan Turing", correct: true },
      { text: "Charles Babbage", correct: false },
      { text: "John von Neumann", correct: false },
      { text: "Dennis Ritchie", correct: false }
    ]
  },
  {
    question: "Which planet rotates on its side?",
    answers: [
      { text: "Uranus", correct: true },
      { text: "Neptune", correct: false },
      { text: "Saturn", correct: false },
      { text: "Mars", correct: false }
    ]
  },
  {
    question: "Which country has the most active volcanoes?",
    answers: [
      { text: "Indonesia", correct: true },
      { text: "Japan", correct: false },
      { text: "Chile", correct: false },
      { text: "United States", correct: false }
    ]
  },
  {
    question: "Which company created the Java programming language?",
    answers: [
      { text: "Sun Microsystems", correct: true },
      { text: "Microsoft", correct: false },
      { text: "IBM", correct: false },
      { text: "Oracle", correct: false }
    ]
  },
  {
    question: "Which scientist discovered the nucleus of the atom?",
    answers: [
      { text: "Ernest Rutherford", correct: true },
      { text: "Niels Bohr", correct: false },
      { text: "J. J. Thomson", correct: false },
      { text: "Max Planck", correct: false }
    ]
  },
  {
    question: "Which planet has the fastest rotation?",
    answers: [
      { text: "Jupiter", correct: true },
      { text: "Saturn", correct: false },
      { text: "Mars", correct: false },
      { text: "Earth", correct: false }
    ]
  },
  {
    question: "Who created Linux?",
    answers: [
      { text: "Linus Torvalds", correct: true },
      { text: "Dennis Ritchie", correct: false },
      { text: "Ken Thompson", correct: false },
      { text: "Richard Stallman", correct: false }
    ]
  },
  {
    question: "Who invented the C programming language?",
    answers: [
      { text: "Dennis Ritchie", correct: true },
      { text: "Bjarne Stroustrup", correct: false },
      { text: "James Gosling", correct: false },
      { text: "Guido van Rossum", correct: false }
    ]
  },
  {
    question: "Who invented Python?",
    answers: [
      { text: "Guido van Rossum", correct: true },
      { text: "James Gosling", correct: false },
      { text: "Dennis Ritchie", correct: false },
      { text: "Bjarne Stroustrup", correct: false }
    ]
  },
  {
    question: "Who invented Java?",
    answers: [
      { text: "James Gosling", correct: true },
      { text: "Guido van Rossum", correct: false },
      { text: "Dennis Ritchie", correct: false },
      { text: "Brendan Eich", correct: false }
    ]
  },
  {
    question: "Who created JavaScript?",
    answers: [
      { text: "Brendan Eich", correct: true },
      { text: "James Gosling", correct: false },
      { text: "Tim Berners-Lee", correct: false },
      { text: "Bill Gates", correct: false }
    ]
  },
  {
    question: "Which country is known as the Land of the Rising Sun?",
    answers: [
      { text: "Japan", correct: true },
      { text: "China", correct: false },
      { text: "South Korea", correct: false },
      { text: "Thailand", correct: false }
    ]
  },
  {
    question: "Who wrote 'Things Fall Apart'?",
    answers: [
      { text: "Chinua Achebe", correct: true },
      { text: "Wole Soyinka", correct: false },
      { text: "Ngũgĩ wa Thiong'o", correct: false },
      { text: "Ben Okri", correct: false }
    ]
  },
  {
    question: "Which novel was written by George Orwell?",
    answers: [
      { text: "Animal Farm", correct: true },
      { text: "Brave New World", correct: false },
      { text: "Lord of the Flies", correct: false },
      { text: "The Catcher in the Rye", correct: false }
    ]
  },
  {
    question: "Which HTTP status code means 'Not Found'?",
    answers: [
      { text: "404", correct: true },
      { text: "200", correct: false },
      { text: "301", correct: false },
      { text: "500", correct: false }
    ]
  },
  {
    question: "Which company developed the Android operating system?",
    answers: [
      { text: "Android Inc.", correct: true },
      { text: "Google", correct: false },
      { text: "Microsoft", correct: false },
      { text: "Apple", correct: false }
    ]
  },
  {
  question: "Which language has the most native speakers in the world?",
  answers: [
    { text: "English", correct: false },
    { text: "Spanish", correct: false },
    { text: "Mandarin Chinese", correct: true },
    { text: "Hindi", correct: false }
  ]
 },
  {
    question: "Who wrote the epic poem 'The Odyssey'?",
    answers: [
      { text: "Homer", correct: true },
      { text: "Virgil", correct: false },
      { text: "Sophocles", correct: false },
      { text: "Aristotle", correct: false }
    ]
  },
  {
  question: "What is the only bird that can fly backwards?",
  answers: [
    { text: "Eagle", correct: false },
    { text: "Hummingbird", correct: true },
    { text: "Parrot", correct: false },
    { text: "Owl", correct: false }
  ]
 },
  {
    question: "What has keys but can't open locks?",
    answers: [
      { text: "A keyboard", correct: true },
      { text: "A treasure chest", correct: false },
      { text: "A map", correct: false },
      { text: "A lock", correct: false }
    ]
  }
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