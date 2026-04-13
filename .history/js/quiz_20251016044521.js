import { db } from "./firebase.js";
import { collection, getDocs, addDoc } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

// Example quizzes (you can also load from Firestore)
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
      { q: "What is the basic unit of life?", options: ["Atom", "Cell", "Tissue", "Organ"], correct: 1 },
      { q: "Plants make food by?", options: ["Respiration", "Photosynthesis", "Transpiration", "Digestion"], correct: 1 },
      { q: "Which organ pumps blood?", options: ["Lungs", "Brain", "Heart", "Kidney"], correct: 2 }
    ]
  }
];

// Render cards
const quizList = document.getElementById("quiz-list");

quizzes.forEach((quiz) => {
  const div = document.createElement("div");
  div.className =
    "bg-white shadow-lg p-8 rounded-3xl hover:shadow-xl transition flex flex-col justify-between border border-gray-100";
  div.innerHTML = `
    <div>
      <div class="flex justify-between items-center mb-3">
        <h3 class="text-2xl font-semibold">${quiz.title}</h3>
        <span class="text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full">Beginner</span>
      </div>
      <p class="text-gray-600 mb-2">📘 ${quiz.category}</p>
      <p class="text-gray-600 mb-2">📈 ${quiz.topic}</p>
      <p class="text-gray-600 mb-2">⏰ ${quiz.time}</p>
      <p class="text-gray-600">🧩 ${quiz.questions.length} questions</p>
    </div>
    <button onclick="startQuiz('${quiz.id}')" class="mt-6 bg-gradient-to-r from-purple-500 to-blue-500 text-white w-full py-3 rounded-xl hover:scale-105 transition">Start Quiz →</button>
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
      <h3 class="font-semibold text-xl mb-2">${index + 1}. ${item.q}</h3>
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

    alert(`You scored ${score} / ${quiz.questions.length}`);
    document.getElementById("quiz-modal").classList.add("hidden");

    // Save result (to Firebase)
    // await addDoc(collection(db, "quizResults"), { user: "Anuj", quizId: quiz.id, score, date: new Date() });
  };
};

window.closeQuiz = function () {
  document.getElementById("quiz-modal").classList.add("hidden");
};
