import { db, collection, getDocs } from "./firebase.js";

const scoreEl = document.getElementById("score");
const performanceEl = document.getElementById("performance");
const xpEl = document.getElementById("xp");
const recContainer = document.getElementById("recommendations");

async function loadResults() {
  const snapshot = await getDocs(collection(db, "quiz_results"));
  const results = [];
  snapshot.forEach((doc) => results.push(doc.data()));

  const latest = results[results.length - 1];
  if (!latest) return (scoreEl.textContent = "No quiz results found");

  scoreEl.textContent = `Score: ${latest.score}%`;
  performanceEl.textContent =
    latest.score >= 90
      ? "Excellent work! You're a top performer."
      : latest.score >= 70
      ? "Good job! Keep learning."
      : "Needs improvement — review your weak areas.";

  const xp = Math.round(latest.score * 2);
  xpEl.textContent = `+${xp} XP Earned`;

  const recommendations = [
    {
      title: "Revise core concepts",
      desc: "Watch YouTube tutorials to strengthen your basics.",
    },
    {
      title: "Practice quizzes",
      desc: "Take more timed quizzes to improve speed.",
    },
    {
      title: "Focus on weak topics",
      desc: "Spend 30 mins daily reviewing your weak areas.",
    },
  ];

  recommendations.forEach((rec) => {
    const div = document.createElement("div");
    div.className = "bg-white border rounded-xl shadow-md p-4 hover:shadow-lg";
    div.innerHTML = `
      <h3 class="text-xl font-semibold text-indigo-700">${rec.title}</h3>
      <p class="text-gray-600">${rec.desc}</p>
    `;
    recContainer.appendChild(div);
  });
}

loadResults();
