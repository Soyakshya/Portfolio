
let questions = [
  {
    question: "Which language runs in a web browser?",
    answers: [
      { text: "Java", correct: false },
      { text: "C", correct: false },
      { text: "Python", correct: false },
      { text: "JavaScript", correct: true }
    ]
  },
  {
    question: "What does CSS stand for?",
    answers: [
      { text: "Central Style Sheets", correct: false },
      { text: "Cascading Style Sheets", correct: true },
      { text: "Cascading Simple Sheets", correct: false },
      { text: "Cars SUVs Sailboats", correct: false }
    ]
  },
  {
    question: "What does HTML stand for?",
    answers: [
      { text: "Hypertext Markup Language", correct: true },
      { text: "Hyperloop Machine Language", correct: false },
      { text: "Helicopters Terminals Motorboats Lamborghinis", correct: false },
      { text: "Home Tool Markup Language", correct: false }
    ]
  },
  {
    question: "What year was JavaScript launched?",
    answers: [
      { text: "1996", correct: false },
      { text: "1995", correct: true },
      { text: "1994", correct: false },
      { text: "None of the above", correct: false }
    ]
  }
];

// Question bank by category
const QUESTION_BANK = {
  web: [
    { question: "Which language runs in a web browser?", explanation: "JavaScript is the programming language of the Web.", answers: [
      { text: "Java", correct: false }, { text: "C", correct: false }, { text: "Python", correct: false }, { text: "JavaScript", correct: true }
    ]},
    { question: "What does CSS stand for?", explanation: "CSS stands for Cascading Style Sheets.", answers: [
      { text: "Central Style Sheets", correct: false }, { text: "Cascading Style Sheets", correct: true }, { text: "Cascading Simple Sheets", correct: false }, { text: "Cars SUVs Sailboats", correct: false }
    ]},
    { question: "What does HTML stand for?", explanation: "HTML stands for Hypertext Markup Language.", answers: [
      { text: "Hypertext Markup Language", correct: true }, { text: "Hyperloop Machine Language", correct: false }, { text: "Helicopters Terminals Motorboats Lamborghinis", correct: false }, { text: "Home Tool Markup Language", correct: false }
    ]},
    { question: "Which HTML tag is used to define a hyperlink?", explanation: "Anchor tag <a> creates hyperlinks.", answers: [
      { text: "<link>", correct: false }, { text: "<href>", correct: false }, { text: "<a>", correct: true }, { text: "<button>", correct: false }
    ]},
    { question: "Which property in CSS changes text color?", explanation: "The CSS 'color' property sets the text color.", answers: [
      { text: "font-color", correct: false }, { text: "text-color", correct: false }, { text: "color", correct: true }, { text: "tint", correct: false }
    ]}
  ],
  js: [
    { question: "Which company developed JavaScript?", explanation: "Netscape created JavaScript in 1995.", answers: [
      { text: "Netscape", correct: true }, { text: "Microsoft", correct: false }, { text: "Sun Microsystems", correct: false }, { text: "Oracle", correct: false }
    ]},
    { question: "How do you write an arrow function?", explanation: "The basic arrow function syntax is () => {}.", answers: [
      { text: "function => () {}", correct: false }, { text: "() => {}", correct: true }, { text: "-> () {}", correct: false }, { text: "fn() {}", correct: false }
    ]},
    { question: "Which method converts JSON string to an object?", explanation: "Use JSON.parse() to convert JSON strings to objects.", answers: [
      { text: "JSON.toObject()", correct: false }, { text: "JSON.stringify()", correct: false }, { text: "JSON.parse()", correct: true }, { text: "Object.parse()", correct: false }
    ]},
    { question: "Which keyword declares a block-scoped variable?", explanation: "'let' and 'const' are block-scoped; here the answer is 'let'.", answers: [
      { text: "var", correct: false }, { text: "let", correct: true }, { text: "static", correct: false }, { text: "scope", correct: false }
    ]},
    { question: "What does NaN stand for?", explanation: "NaN means Not a Number.", answers: [
      { text: "Not a Node", correct: false }, { text: "Not a Number", correct: true }, { text: "Name a Number", correct: false }, { text: "None and Null", correct: false }
    ]}
  ]
};

// DOM Elements
const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const progressEl = document.getElementById('progress');

// New UI elements
const startScreen = document.getElementById('start-screen');
const startForm = document.getElementById('start-form');
const categoryEl = document.getElementById('category');
const difficultyEl = document.getElementById('difficulty');
const numQuestionsEl = document.getElementById('num-questions');
const timerEl = document.getElementById('timer');
const muteBtn = document.getElementById('mute-btn');
const pauseBtn = document.getElementById('pause-btn');
const reviewCard = document.getElementById('review-card');
const reviewList = document.getElementById('review-list');
const playAgainBtn = document.getElementById('play-again-btn');
const highscoreBox = document.getElementById('highscore-box');
const highscoreValueEl = document.getElementById('highscore');
const explanationEl = document.getElementById('explanation');
const timebarFill = document.getElementById('timebar-fill');

let currentIndex = 0;
let score = 0;
let selectedDetail = [];
let timerId = null;
let remaining = 0;
let muted = false;
let autoNextId = null;
let perQuestionTime = 15;
let paused = false;

const DIFFICULTY_TIME = { easy: 20, medium: 15, hard: 10 };

function setScreen(screen) {
  // screen: 'start' | 'quiz' | 'review'
  if (screen === 'start') {
    startScreen.classList.remove('hidden');
    document.getElementById('quiz-card').classList.add('hidden');
    reviewCard.classList.add('hidden');
    timerEl.classList.add('hidden');
    nextBtn.classList.remove('hidden');
    restartBtn.classList.add('hidden');
  } else if (screen === 'quiz') {
    startScreen.classList.add('hidden');
    document.getElementById('quiz-card').classList.remove('hidden');
    reviewCard.classList.add('hidden');
    timerEl.classList.remove('hidden');
    setPaused(false);
  } else if (screen === 'review') {
    startScreen.classList.add('hidden');
    document.getElementById('quiz-card').classList.add('hidden');
    reviewCard.classList.remove('hidden');
    timerEl.classList.add('hidden');
  }
}

function startQuiz({ category, difficulty, count }) {
  // Build question set
  const bank = QUESTION_BANK[category] || QUESTION_BANK.web;
  const shuffled = [...bank].sort(() => Math.random() - 0.5);
  questions = shuffled.slice(0, Math.max(1, Math.min(count, bank.length)));

  currentIndex = 0;
  score = 0;
  selectedDetail = [];
  nextBtn.textContent = 'Next';
  nextBtn.disabled = true;
  setScreen('quiz');

  perQuestionTime = DIFFICULTY_TIME[difficulty] ?? DIFFICULTY_TIME.medium;
  remaining = perQuestionTime;
  showQuestion();
  updateProgress();
}

function showQuestion() {
  resetState();

  const current = questions[currentIndex];
  questionEl.textContent = current.question;

  // Shuffle answers per question
  const shuffledAnswers = [...current.answers].sort(() => Math.random() - 0.5);
  shuffledAnswers.forEach((answer, i) => {
    const btn = document.createElement('button');
    btn.className = 'btn answer';
    btn.dataset.correct = answer.correct;

    const badge = document.createElement('span');
    badge.className = 'answer__index';
    badge.textContent = String.fromCharCode(65 + i); // A, B, C, D (per shuffled order)

    const label = document.createElement('span');
    label.textContent = answer.text;

    btn.appendChild(badge);
    btn.appendChild(label);
    btn.addEventListener('click', selectAnswer);

    answersEl.appendChild(btn);
  });

  // Hide & clear explanation for new question
  explanationEl.classList.add('hidden');
  explanationEl.textContent = '';

  // Start timer for this question
  startTimer();
}

function resetState() {
  nextBtn.disabled = true;
  while (answersEl.firstChild) answersEl.removeChild(answersEl.firstChild);
  stopTimer();
  if (autoNextId) { clearTimeout(autoNextId); autoNextId = null; }
}

function selectAnswer(e) {
  const selectedBtn = e.currentTarget;
  const isCorrect = selectedBtn.dataset.correct === 'true';

  if (isCorrect) {
    selectedBtn.classList.add('correct');
    score++;
    playCorrect();
  } else {
    selectedBtn.classList.add('wrong');
    playWrong();
  }

  // Reveal correct answer and disable all
  Array.from(answersEl.children).forEach(btn => {
    btn.disabled = true;
    const correct = btn.dataset.correct === 'true';
    if (correct) btn.classList.add('correct');
  });

  nextBtn.disabled = false;

  // Record for review
  const current = questions[currentIndex];
  selectedDetail[currentIndex] = {
    question: current.question,
    your: selectedBtn.innerText.replace(/^\s*[A-D]\s*/, '').trim(),
    correct: current.answers.find(a => a.correct)?.text || '',
    explanation: current.explanation || ''
  };

  stopTimer();

  // Show explanation
  if (current.explanation) {
    explanationEl.textContent = current.explanation;
    explanationEl.classList.remove('hidden');
  }
}

function updateProgress() {
  progressEl.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
}

function showScore() {
  resetState();
  const percent = Math.round((score / questions.length) * 100);

  // High score
  const key = 'quiz_best_percent';
  const best = Number(localStorage.getItem(key) || 0);
  if (percent > best) localStorage.setItem(key, String(percent));

  // Build review
  reviewList.innerHTML = '';
  selectedDetail.forEach((item, idx) => {
    const div = document.createElement('div');
    div.className = 'review-item';
    div.innerHTML = `
      <div class="review-q">${idx + 1}. ${item.question}</div>
      <div class="review-a">
        <div class="you">Your answer: ${item.your || '<em>None</em>'}</div>
        <div class="correct">Correct answer: ${item.correct}</div>
        ${item.explanation ? `<div class="exp">Explanation: ${item.explanation}</div>` : ''}
      </div>
    `;
    reviewList.appendChild(div);
  });

  // Header
  document.querySelector('#review-card .section-title').textContent = `Score: ${score}/${questions.length} (${percent}%)`;

  // Show review screen
  setScreen('review');
}

function handleNext() {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
    updateProgress();
  } else {
    // End of quiz
    showScore();
    progressEl.textContent = 'Quiz complete';
    nextBtn.classList.add('hidden');
    restartBtn.classList.add('hidden');
  }
}

// Timer utilities
function startTimer() {
  // reset remaining for each question
  remaining = perQuestionTime;
  timerEl.textContent = `${remaining}s`;
  if (timebarFill) timebarFill.style.width = '100%';
  if (timerId) clearInterval(timerId);
  if (paused) return; // don't start interval if paused
  timerId = setInterval(() => {
    remaining--;
    timerEl.textContent = `${remaining}s`;
    if (timebarFill) {
      const pct = Math.max(0, (remaining / perQuestionTime) * 100);
      timebarFill.style.width = pct + '%';
    }
    if (remaining <= 0) {
      stopTimer();
      if (timebarFill) timebarFill.style.width = '0%';
      handleTimeout();
    }
  }, 1000);
}

function stopTimer() {
  if (timerId) clearInterval(timerId);
  timerId = null;
}

function setPaused(flag) {
  paused = flag;
  pauseBtn.setAttribute('aria-pressed', String(paused));
  pauseBtn.textContent = paused ? '▶️' : '⏸️';
  if (paused) {
    stopTimer();
  } else {
    // resume timer from remaining
    if (remaining > 0 && document.getElementById('quiz-card') && !document.getElementById('quiz-card').classList.contains('hidden')) {
      if (timerId) clearInterval(timerId);
      timerId = setInterval(() => {
        remaining--;
        timerEl.textContent = `${remaining}s`;
        if (timebarFill) {
          const pct = Math.max(0, (remaining / perQuestionTime) * 100);
          timebarFill.style.width = pct + '%';
        }
        if (remaining <= 0) {
          stopTimer();
          if (timebarFill) timebarFill.style.width = '0%';
          handleTimeout();
        }
      }, 1000);
    }
  }
}

function handleTimeout() {
  // Mark correct answer, disable all, record none, and auto-next
  Array.from(answersEl.children).forEach(btn => {
    btn.disabled = true;
    const correct = btn.dataset.correct === 'true';
    if (correct) btn.classList.add('correct');
  });
  nextBtn.disabled = false;

  const current = questions[currentIndex];
  selectedDetail[currentIndex] = {
    question: current.question,
    your: '',
    correct: current.answers.find(a => a.correct)?.text || '',
    explanation: current.explanation || ''
  };

  autoNextId = setTimeout(() => {
    handleNext();
  }, 1000);

  // Show explanation on timeout
  if (current.explanation) {
    explanationEl.textContent = current.explanation;
    explanationEl.classList.remove('hidden');
  }
}

// Sound utilities (simple WebAudio beeps)
let audioCtx;
function initAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
}
function beep(freq, duration = 120) {
  if (muted) return;
  initAudio();
  const o = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  o.connect(g);
  g.connect(audioCtx.destination);
  o.frequency.value = freq;
  o.type = 'sine';
  g.gain.setValueAtTime(0.001, audioCtx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.2, audioCtx.currentTime + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration / 1000);
  o.start();
  o.stop(audioCtx.currentTime + duration / 1000);
}
function playCorrect() { beep(880, 150); }
function playWrong() { beep(220, 200); }

// Event listeners
nextBtn.addEventListener('click', handleNext);
restartBtn.addEventListener('click', () => {
  nextBtn.classList.remove('hidden');
  setScreen('start');
});
playAgainBtn.addEventListener('click', () => {
  setScreen('start');
});
startForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const category = categoryEl.value;
  const difficulty = difficultyEl.value;
  const count = parseInt(numQuestionsEl.value, 10) || 5;
  remaining = DIFFICULTY_TIME[difficulty] ?? 15;
  nextBtn.classList.remove('hidden');
  startQuiz({ category, difficulty, count });
});
muteBtn.addEventListener('click', () => {
  muted = !muted;
  muteBtn.setAttribute('aria-pressed', String(muted));
  muteBtn.textContent = muted ? '🔇' : '🔊';
});
pauseBtn.addEventListener('click', () => {
  setPaused(!paused);
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  const quizVisible = !document.getElementById('quiz-card').classList.contains('hidden');
  if (!quizVisible) return;

  const key = e.key.toLowerCase();
  if (["a","b","c","d"].includes(key)) {
    const idx = key.charCodeAt(0) - 97; // 0..3
    const btn = answersEl.children[idx];
    if (btn && !btn.disabled) btn.click();
  } else if (key === 'enter') {
    if (!nextBtn.disabled) nextBtn.click();
  } else if (key === 'p') {
    setPaused(!paused);
  }
});

// Initialize UI
function init() {
  // Load best score
  const best = Number(localStorage.getItem('quiz_best_percent') || 0);
  if (highscoreValueEl) highscoreValueEl.textContent = String(best) + '%';
  setScreen('start');
}

init();
