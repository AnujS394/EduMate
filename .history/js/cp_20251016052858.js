// Initialize Firestore (firebase.js must already be loaded)
const db = firebase.firestore();

// Fetch data from quizResults collection
async function loadCareerData() {
  const snapshot = await db.collection("quizResults").get();
  let results = {};

  snapshot.forEach((doc) => {
    const data = doc.data();
    for (const [key, value] of Object.entries(data.scores || {})) {
      results[key] = (results[key] || 0) + value;
    }
  });

  renderCharts(results);
  renderRecommendations(results);
}

function renderCharts(results) {
  const labels = Object.keys(results);
  const values = Object.values(results);

  // Radar Chart
  new Chart(document.getElementById("radarChart"), {
    type: "radar",
    data: {
      labels,
      datasets: [
        {
          label: "Skill Fit",
          data: values,
          backgroundColor: "rgba(99,102,241,0.2)",
          borderColor: "#6366F1",
          borderWidth: 2,
        },
      ],
    },
    options: {
      scales: { r: { beginAtZero: true, max: 100 } },
      plugins: { legend: { display: false } },
    },
  });

  // Bar Chart
  new Chart(document.getElementById("barChart"), {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Career Match %",
          data: values,
          backgroundColor: "rgba(147,51,234,0.7)",
          borderRadius: 10,
        },
      ],
    },
    options: {
      scales: { y: { beginAtZero: true, max: 100 } },
      plugins: { legend: { display: false } },
    },
  });
}

function renderRecommendations(results) {
  const container = document.getElementById("careerCards");
  container.innerHTML = "";
  const sorted = Object.entries(results).sort((a, b) => b[1] - a[1]);
  sorted.slice(0, 3).forEach(([career, score]) => {
    const card = document.createElement("div");
    card.className =
      "bg-white shadow-xl rounded-3xl p-6 border-t-4 border-indigo-500 transition hover:scale-105";
    card.innerHTML = `
      <div class="flex justify-between items-center mb-4">
        <h3 class="text-xl font-bold">${career}</h3>
        <span class="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-semibold">${score}%</span>
      </div>
      <p class="text-gray-500">Key Skills:</p>
      <div class="mt-2 flex flex-wrap gap-2">
        <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">Leadership</span>
        <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">Data Analysis</span>
        <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">Problem Solving</span>
      </div>
      <p class="text-gray-500 mt-4">Growth Areas:</p>
      <div class="mt-2 flex flex-wrap gap-2">
        <span class="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">Communication</span>
        <span class="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">Teamwork</span>
      </div>
    `;
    container.appendChild(card);
  });
}

// Regenerate button
document.getElementById("regenerate").addEventListener("click", loadCareerData);

// Skill range input simulation
document.getElementById("skillRange").addEventListener("input", (e) => {
  document.getElementById("confidence").textContent =
    `${e.target.value}% AI Confidence`;
});

// Load data initially
loadCareerData();
