import { db, collection, getDocs, addDoc } from "./firebase.js";

const quizContainer = document.getElementById("quiz-container");
const questionText = document.getElementById("question-text");
const optionsDiv = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const loading = document.getElementById("loading");
const resultContainer = document.getElementById("result-container");
const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timer");

let quizData = [];
let currentQuestion = 0;
let correctCount = 0;
let timer = 0;
let interval;

// Fetch quiz questions from Firebase
async function loadQuiz() {
  const snapshot = await getDocs(collection(db, "quizzes"));
  snapshot.forEach((doc) => {
    quizData.push(doc.data());
  });

  if (quizData.length === 0) {
    loading.innerText = "No quiz found in database.";
    return;
  }

  loading.classList.add("hidden");
  quizContainer.classList.remove("hidden");
  startTimer();
  showQuestion();
}

function showQuestion() {
  const q = quizData[currentQuestion];
  questionText.textContent = q.question;
  optionsDiv.innerHTML = "";

  q.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className =
      "border-2 border-gray-200 hover:border-indigo-400 rounded-xl py-3 px-4 w-full text-lg hover:bg-indigo-50";
    btn.textContent = opt;
    btn.onclick = () => selectAnswer(btn, q.answer);
    optionsDiv.appendChild(btn);
  });
}

function selectAnswer(button, correctAnswer) {
  const allBtns = optionsDiv.querySelectorAll("button");
  allBtns.forEach((b) => (b.disabled = true));

  if (button.textContent === correctAnswer) {
    button.classList.add("bg-green-100", "border-green-500");
    correctCount++;
  } else {
    button.classList.add("bg-red-100", "border-red-500");
  }

  nextBtn.classList.remove("hidden");
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  nextBtn.classList.add("hidden");
  if (currentQuestion < quizData.length) {
    showQuestion();
  } else {
    finishQuiz();
  }
});

function startTimer() {
  interval = setInterval(() => {
    timer++;
    const minutes = String(Math.floor(timer / 60)).padStart(2, "0");
    const seconds = String(timer % 60).padStart(2, "0");
    timerDisplay.textContent = `${minutes}:${seconds}`;
  }, 1000);
}

async function finishQuiz() {
  clearInterval(interval);
  quizContainer.classList.add("hidden");
  resultContainer.classList.remove("hidden");

  const score = Math.round((correctCount / quizData.length) * 100);
  scoreDisplay.textContent = `Your Score: ${score}% (${correctCount}/${quizData.length} correct)`;

  await addDoc(collection(db, "quiz_results"), {
    score,
    correct: correctCount,
    total: quizData.length,
    time: timer,
    date: new Date().toISOString(),
  });
}

loadQuiz();
