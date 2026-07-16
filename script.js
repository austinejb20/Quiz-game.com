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
    {
    question: "Who created React?",
    answers: [
      { text: "Google", correct: false },
      { text: "Facebook", correct: true },
      { text: "Microsoft", correct: false },
      { text: "Amazon", correct: false },
    ],
  },
  {
    question: "Which HTML tag creates a hyperlink?",
    answers: [
      { text: "<link>", correct: false },
      { text: "<href>", correct: false },
      { text: "<a>", correct: true },
      { text: "<url>", correct: false },
    ],
  },
  {
    question: "Which language is used to style web pages?",
    answers: [
      { text: "HTML", correct: false },
      { text: "CSS", correct: true },
      { text: "Python", correct: false },
      { text: "Java", correct: false },
    ],
  },
  {
    question: "How many days are in a leap year?",
    answers: [
      { text: "365", correct: false },
      { text: "366", correct: true },
      { text: "364", correct: false },
      { text: "367", correct: false },
    ],
  },
  {
    question: "Which company developed JavaScript?",
    answers: [
      { text: "Google", correct: false },
      { text: "Microsoft", correct: false },
      { text: "Netscape", correct: true },
      { text: "Oracle", correct: false },
    ],
  },
  {
    question: "Which method is used to add an element to the end of an array?",
    answers: [
      { text: "push()", correct: true },
      { text: "pop()", correct: false },
      { text: "shift()", correct: false },
      { text: "slice()", correct: false },
    ],
  },
  {
    question: "Which keyword declares a constant in JavaScript?",
    answers: [
      { text: "let", correct: false },
      { text: "var", correct: false },
      { text: "const", correct: true },
      { text: "static", correct: false },
    ],
  },
  {
    question: "What does DOM stand for?",
    answers: [
      { text: "Data Object Management", correct: false },
      { text: "Digital Object Model", correct: false },
      { text: "Document Order Method", correct: false },
      { text: "Document Object Model", correct: true },
    ],
  },
  {
    question: "Which React hook runs side effects?",
    answers: [
      { text: "useState()", correct: false },
      { text: "useRef()", correct: false },
      { text: "useEffect()", correct: true },
      { text: "useMemo()", correct: false },
    ],
  },
  {
    question: "Which CSS property changes the text color?",
    answers: [
      { text: "font-color", correct: false },
      { text: "text-color", correct: false },
      { text: "color", correct: true },
      { text: "background-color", correct: false },
    ],
  },
  {
    question: "Which method displays a popup message in JavaScript?",
    answers: [
      { text: "alert()", correct: true },
      { text: "console.log()", correct: false },
      { text: "prompt()", correct: false },
      { text: "confirm()", correct: false },
    ],
  },
  {
    question: "What does HTML stand for?",
    answers: [
      { text: "High Text Machine Language", correct: false },
      { text: "Hyper Transfer Markup Language", correct: false },
      { text: "Hyper Text Markup Language", correct: true },
      { text: "Home Tool Markup Language", correct: false },
    ],
  },
  {
    question: "Which symbol is used for single-line comments in JavaScript?",
    answers: [
      { text: "/* */", correct: false },
      { text: "#", correct: false },
      { text: "//", correct: true },
      { text: "<!-- -->", correct: false },
    ],
  },
  {
  question: "What causes a React component to re-render?",
  answers: [
    { text: "Changing state or props", correct: true },
    { text: "Only refreshing the page", correct: false },
    { text: "Writing CSS", correct: false },
    { text: "Importing a component", correct: false }
  ]
},
{
  question: "Why does React use a Virtual DOM?",
  answers: [
    { text: "To directly edit the real DOM faster", correct: false },
    { text: "To improve performance by minimizing real DOM updates", correct: true },
    { text: "To store backend data", correct: false },
    { text: "To replace JavaScript", correct: false }
  ]
},
{
  question: "What does the JavaScript event loop do?",
  answers: [
    { text: "Runs CSS animations", correct: false },
    { text: "Handles asynchronous code execution", correct: true },
    { text: "Compiles JSX into HTML", correct: false },
    { text: "Stores database records", correct: false }
  ]
},
{
  question: "What is a Promise in JavaScript?",
  answers: [
    { text: "A guaranteed return value", correct: false },
    { text: "An object representing eventual completion or failure of async operation", correct: true },
    { text: "A CSS animation tool", correct: false },
    { text: "A database query", correct: false }
  ]
},
{
  question: "What does asynchronus programming mean?",
  answers: [
    { text: "To store API data permanently", correct: false },
    { text: "To memorize expensive calculations and avoid re-computation", correct: true },
    { text: "To replace useState", correct: false },
    { text: "To handle routing", correct: false }
  ]
},
{
  question: "What is the main purpose of JavaScript execution context?",
  answers: [
    { text: "To store CSS styles", correct: false },
    { text: "To manage how code is executed and variables are stored", correct: true },
    { text: "To compile HTML pages", correct: false },
    { text: "To connect APIs automatically", correct: false }
  ]
},
{
  question: "What is a closure in JavaScript?",
  answers: [
    { text: "A function that has access to its outer function scope", correct: true },
    { text: "A loop inside a function", correct: false },
    { text: "A method that closes the browser", correct: false },
    { text: "A CSS styling technique", correct: false }
  ]
},
{
  question: "What is memoization in programming ?",
  answers: [
    { text: "A way to delete data", correct: false },
    { text: "Caching function results to improve preformance", correct: true },
    { text: "A CSS technique", correct: false },
    { text: "A database type", correct: false }
  ]
},
{
  question: "Why does React use a Virtual DOM?",
  answers: [
    { text: "To directly edit the real DOM faster", correct: false },
    { text: "To improve performance by minimizing real DOM updates", correct: true },
    { text: "To store backend data", correct: false },
    { text: "To replace JavaScript", correct: false }
  ]
},
{
  question: "What does the JavaScript event loop do?",
  answers: [
    { text: "Runs CSS animations", correct: false },
    { text: "Handles asynchronous code execution", correct: true },
    { text: "Compiles JSX into HTML", correct: false },
    { text: "Stores database records", correct: false }
  ]
},
{
  question: "What is a Promise in JavaScript?",
  answers: [
    { text: "A guaranteed return value", correct: false },
    { text: "An object representing eventual completion or failure of async operation", correct: true },
    { text: "A CSS animation tool", correct: false },
    { text: "A database query", correct: false }
  ]
},
{
  question: "When does useEffect run in React by default?",
  answers: [
    { text: "Only on button click", correct: false },
    { text: "After every render", correct: true },
    { text: "Only on page refresh", correct: false },
    { text: "Before component mounts only", correct: false }
  ]
},
{
  question: "What is a REST API?",
  answers: [
    { text: "A database system", correct: false },
    { text: "A way for frontend and backend to communicate over HTTP", correct: true },
    { text: "A programming language", correct: false },
    { text: "A React library", correct: false }
  ]
},
{
  question: "What is the main purpose of JavaScript execution context?",
  answers: [
    { text: "To store CSS styles", correct: false },
    { text: "To manage how code is executed and variables are stored", correct: true },
    { text: "To compile HTML pages", correct: false },
    { text: "To connect APIs automatically", correct: false }
  ]
},
{
  question: "What is Node.js mainly used for?",
  answers: [
    { text: "Frontend styling", correct: false },
    { text: "Running JavaScript on the server", correct: true },
    { text: "Building mobile apps only", correct: false },
    { text: "Designing UI components", correct: false }
  ]
}
];

// QUIZ STATE VARS 
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// event listeners 
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz(){
    // reset vars 
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = 0;
    
    startScreen.classList.remove("active");
    quizScreen.classList.add("active");
    
    showQuestion()
}

function showQuestion(){
    // reset state 
    answersDisabled = false;
    
    const currentQuestion = quizQuestions[currentQuestionIndex];
    
    currentQuestionSpan.textContent = currentQuestionIndex + 1;
    
 const progresspercent = (currentQuestionIndex / quizQuestions. length)  * 100;
 progressBar.style.width = progresspercent + "%" 

  questionText .textContent = currentQuestion.question;
    
    answersContainer.innerHTML = "";
    
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        console.log(button);
        button.textContent = answer.text
        button.classList.add("answer-btn");
        
        // what is a dataset? it's a property of the button element that allows you to store custom data
        button.dataset.correct = answer.correct
        
        button.addEventListener("click", selectAnswer);
        
        answersContainer.appendChild(button);
    });
}

function selectAnswer(event) {
    //   optimization check
    if(answersDisabled) return;
    
    answersDisabled = true;
    
    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true";
    
    //    Here Array.from() is used to convert the NodeList return by answersContainer.children into an array, this is beacuse NodeList is not an array and we need to use the forEach method 
    Array.from(answersContainer.children).forEach(button => {
        if(button.dataset.correct === "true") {
            button.classList.add("correct");
        } else if (button === selectedButton ) {
            button.classList.add("incorrect");
        }
    });
    
    if(isCorrect) {
        score++;
        scoreSpan.textContent = score;
    }
    
    setTimeout(() => {
        currentQuestionIndex++;
        
        // check if there are more questions or if the quiz is over    
        if(currentQuestionIndex < quizQuestions.length) {
            showQuestion()
        } else {
            showResults()
        }
    },1000)
}

function showResults() { 
    quizScreen.classList.remove("active")
    resultScreen.classList.add("active")
    
    finalScoreSpan.textContent = score;
    
    const percentage = (score / quizQuestions.length) * 100;
    
    if(percentage === 100) {
        resultMessage.textContent = "perfect! You're a genius!";
    } else if (percentage >= 80)  {
        resultMessage.textContent = "Great job! You know your stuff!";
    } else if (percentage >= 60)  {
        resultMessage.textContent = "Good effort! Keep learning!";
    } else if (percentage >= 40)   {
        resultMessage.textContent = "Not bad! Try again to improve!";
    } else {
        resultMessage.textContent = "keep studying! You'll get better!";
    }
}



function restartQuiz() {
    resultScreen.classList.remove("active");
    
    startQuiz();
}
