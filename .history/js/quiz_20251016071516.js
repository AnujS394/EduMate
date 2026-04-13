import { db } from "./firebase.js";

// Sample quizzes (you can also store them in Firestore)
const quizzes = [
  {
    id: "math",
    title: "Mathematics Fundamentals",
    category: "Mathematics",
    topic: "Algebra & Geometry",
    time: "15 minutes",
    questions: [
      { q: "What is 5 + 7?", options: ["10", "11", "12", "13"], correct: 2 },
      { q: "Area of a circle formula?", options: ["πr²", "2πr", "r²/π", "πr"], correct: 0 },
      { q: "Simplify: 3x + 2x", options: ["5x", "6x", "x²", "2x³"], correct: 0 }
    ]
  },
  {
    id: "science",
    title: "Science: The Living World",
    category: "Science",
    topic: "Biology Basics",
    time: "20 minutes",
    questions: [
      { q: "Basic unit of life?", options: ["Atom", "Cell", "Tissue", "Organ"], correct: 1 },
      { q: "Plants make food by?", options: ["Respiration", "Photosynthesis", "Transpiration", "Digestion"], correct: 1 },
      { q: "Organ pumps blood?", options: ["Lungs", "Brain", "Heart", "Kidney"], correct: 2 }
    ]
  },
  {
    id: "logic",
    title: "Critical Thinking Challenge",
    category: "Logic",
    topic: "Problem Solving",
    time: "25 minutes",
    questions: [
      { q: "Which one is odd?", options: ["2", "4", "6", "9"], correct: 3 },
      { q: "Opposite of 'hot'?", options: ["Cold", "Warm", "Cool", "Boiling"], correct: 0 },
      { q: "Which is bigger?", options: ["12", "21", "10", "11"], correct: 1 }
    ]
  },
  {
    id: "english",
    title: "English Mastery",
    category: "Language",
    topic: "Grammar & Vocabulary",
    time: "15 minutes",
    questions: [
      { q: "Choose correct sentence:", options: ["He go", "He goes", "He gone", "He going"], correct: 1 },
      { q: "Antonym of 'happy'?", options: ["Sad", "Glad", "Joyful", "Lucky"], correct: 0 },
      { q: "Plural of 'mouse'?", options: ["mouses", "mice", "mouse", "mices"], correct: 1 }
    ]
  },
  {
    id: "gk",
    title: "General Knowledge",
    category: "GK",
    topic: "World & India",
    time: "20 minutes",
    questions: [
      { q: "Capital of France?", options: ["Rome", "Paris", "Berlin", "Madrid"], correct: 1 },
      { q: "Who wrote Ramayana?", options: ["Tulsidas", "Valmiki", "Veda Vyasa", "Kalidas"], correct: 1 },
      { q: "Largest ocean?", options: ["Atlantic", "Indian", "Pacific", "Arctic"], correct: 2 }
    ]
  },
  {
    id: "history",
    title: "History Explorer",
    category: "History",
    topic: "Ancient Civilizations",
    time: "30 minutes",
    questions: [
      { q: "Pyramids are in?", options: ["India", "Greece", "Egypt", "Mexico"], correct: 2 },
      { q: "Who discovered America?", options: ["Columbus", "Newton", "Einstein", "Edison"], correct: 0 },
      { q: "World War II ended in?", options: ["1945", "1939", "1918", "1950"], correct: 0 }
    ]
  }
];

// Render quiz cards
const quizList = document.getElementById("quiz-list");

quizzes.forEach((quiz) => {
  const div = document.createElement("div");
  div.className =
    "bg-white shadow-lg p-10 rounded-3xl hover:shadow-2xl transition-all transform hover:-translate-y-2 flex flex-col justify-between border border-gray-100";
  div.innerHTML = `
    <div>
      <div class="flex justify-between items-center mb-3">
        <h3 class="text-2xl font-bold text-gray-800">${quiz.title}</h3>
        <span class="text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full">Beginner</span>
      </div>
      <p class="text-gray-600 mb-2">📘 ${quiz.category}</p>
      <p class="text-gray-600 mb-2">📈 ${quiz.topic}</p>
      <p class="text-gray-600 mb-2">⏰ ${quiz.time}</p>
      <p class="text-gray-600">🧩 ${quiz.questions.length} questions</p>
    </div>
    <button onclick="startQuiz('${quiz.id}')" class="mt-6 bg-gradient-to-r from-purple-500 to-blue-500 text-white w-full py-4 rounded-xl text-lg font-semibold hover:scale-105 transition">Start Quiz →</button>
  `;
  quizList.appendChild(div);
});

window.startQuiz = function (id) {
  const quiz = quizzes.find((q) => q.id === id);
  document.getElementById("quiz-title").innerText = quiz.title;
  const questionsDiv = document.getElementById("quiz-questions");
  questionsDiv.innerHTML = "";

  quiz.questions.forEach((item, index) => {
    const qDiv = document.createElement("div");
    qDiv.innerHTML = `
      <h3 class="font-semibold text-xl mb-3">${index + 1}. ${item.q}</h3>
      ${item.options
        .map(
          (opt, i) =>
            `<label class="block"><input type="radio" name="q${index}" value="${i}" class="mr-2"> ${opt}</label>`
        )
        .join("")}
    `;
    questionsDiv.appendChild(qDiv);
  });

  document.getElementById("quiz-modal").classList.remove("hidden");

  document.getElementById("submit-quiz").onclick = () => {
    let score = 0;
    quiz.questions.forEach((q, i) => {
      const ans = document.querySelector(`input[name="q${i}"]:checked`);
      if (ans && parseInt(ans.value) === q.correct) score++;
    });

    alert(`✅ You scored ${score} / ${quiz.questions.length}`);
    document.getElementById("quiz-modal").classList.add("hidden");
  };
};

window.closeQuiz = function () {
  document.getElementById("quiz-modal").classList.add("hidden");
};
