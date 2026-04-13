const db = firebase.firestore();
const userId = "anuj_sharma"; // Example user (replace with auth ID)

// Define Skill Tracks
const skillTracks = [
  {
    id: "ai_ml",
    title: "AI / Machine Learning",
    level: "Intermediate",
    progress: 0,
    resources: [
      { name: "Intro to AI (YouTube)", link: "https://youtu.be/JMUxmLyrhSk" },
      { name: "Machine Learning Crash Course", link: "https://developers.google.com/machine-learning/crash-course" },
      { name: "Kaggle Learn: Intro to ML", link: "https://www.kaggle.com/learn/intro-to-machine-learning" },
    ]
  },
  {
    id: "web_dev",
    title: "Full Stack Web Development",
    level: "Beginner",
    progress: 0,
    resources: [
      { name: "HTML, CSS, JS (FreeCodeCamp)", link: "https://www.freecodecamp.org/learn/" },
      { name: "Web Dev Bootcamp (YouTube)", link: "https://youtu.be/zJSY8tbf_ys" },
      { name: "MDN Docs", link: "https://developer.mozilla.org/en-US/" },
    ]
  },
  {
    id: "data_analysis",
    title: "Data Analysis",
    level: "Beginner",
    progress: 0,
    resources: [
      { name: "Data Analytics Full Course (YouTube)", link: "https://youtu.be/xiKcJdC_C0s" },
      { name: "Pandas Tutorial", link: "https://www.kaggle.com/learn/pandas" },
      { name: "Excel Skills for Business", link: "https://www.coursera.org/learn/excel-essentials" },
    ]
  }
];

async function loadRoadmap() {
  const userDoc = await db.collection("userRoadmaps").doc(userId).get();
  const userData = userDoc.exists ? userDoc.data() : {};

  const container = document.getElementById("roadmapContainer");
  container.innerHTML = "";

  skillTracks.forEach(track => {
    const userProgress = userData[track.id]?.progress || 0;

    const card = `
      <div class="bg-white rounded-2xl p-6 shadow-md flex flex-col justify-between">
        <div>
          <h3 class="text-xl font-bold text-purple-700">${track.title}</h3>
          <p class="text-gray-500">${track.level}</p>
          <div class="w-full bg-gray-200 rounded-full h-3 mt-4">
            <div class="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-500" style="width: ${userProgress}%;"></div>
          </div>
          <p class="text-sm mt-2 text-gray-500">${userProgress}% completed</p>

          <h4 class="font-semibold mt-4">📚 Resources:</h4>
          <ul class="list-disc ml-5 mt-2 space-y-1">
            ${track.resources.map(r => `<li><a href="${r.link}" target="_blank" class="text-blue-600 hover:underline">${r.name}</a></li>`).join('')}
          </ul>
        </div>

        <button
          onclick="markCompleted('${track.id}')"
          class="mt-6 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition">
          Mark as Completed
        </button>
      </div>
    `;
    container.innerHTML += card;
  });
}

// Update Progress in Firebase
async function markCompleted(trackId) {
  const userRef = db.collection("userRoadmaps").doc(userId);
  const userDoc = await userRef.get();
  const data = userDoc.exists ? userDoc.data() : {};

  const currentProgress = data[trackId]?.progress || 0;
  const newProgress = Math.min(currentProgress + 25, 100); // +25% each time

  await userRef.set(
    {
      [trackId]: { progress: newProgress, updatedAt: new Date() },
    },
    { merge: true }
  );

  if (newProgress === 100) {
    alert(`🎉 You completed ${trackId.replace("_", " ")}! XP awarded!`);
    // Add XP to achievements
    const userStatsRef = db.collection("userStats").doc(userId);
    await userStatsRef.set({ xp: firebase.firestore.FieldValue.increment(50) }, { merge: true });
  }

  loadRoadmap();
}

loadRoadmap();
