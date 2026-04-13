const db = firebase.firestore();
const userId = "anuj_sharma"; // Replace later with auth

async function loadAchievements() {
  const doc = await db.collection("userStats").doc(userId).get();

  let data = doc.exists
    ? doc.data()
    : { xp: 0, level: 0, streak: 1, badges: [], completedCourses: [] };

  const nextLevelXp = 100;
  const progressPercent = Math.min((data.xp / nextLevelXp) * 100, 100);

  // Update Stats
  document.getElementById("xp").textContent = data.xp;
  document.getElementById("level").textContent = data.level;
  document.getElementById("progressBar").style.width = `${progressPercent}%`;
  document.getElementById("streak").textContent = data.streak;
  document.getElementById("badges").textContent = data.badges.length;
  document.getElementById("levelStat").textContent = data.level;
  document.getElementById("rank").textContent = data.rank || 0;
  document.getElementById("rankStat").textContent = `#${data.rank || 0}`;

  renderBadges(data.badges);
}

function renderBadges(earnedBadges) {
  const badgeList = [
    { id: "first_steps", name: "First Steps", desc: "Complete your first quiz" },
    { id: "logical_thinker", name: "Logical Thinker", desc: "Score 80%+ in Logic" },
    { id: "math_master", name: "Math Master", desc: "Complete 3 Math quizzes" },
    { id: "consistent_learner", name: "Consistent Learner", desc: "Maintain 7-day streak" },
  ];

  const earnedContainer = document.getElementById("earnedBadges");
  const lockedContainer = document.getElementById("lockedBadges");

  earnedContainer.innerHTML = "";
  lockedContainer.innerHTML = "";

  badgeList.forEach(badge => {
    const isEarned = earnedBadges.includes(badge.id);
    const card = `
      <div class="p-5 rounded-2xl shadow-md ${isEarned ? 'bg-white' : 'bg-gray-100 opacity-70'}">
        <div class="text-4xl mb-2">${isEarned ? "🏅" : "🔒"}</div>
        <h3 class="font-semibold text-lg">${badge.name}</h3>
        <p class="text-sm text-gray-500">${badge.desc}</p>
      </div>
    `;
    (isEarned ? earnedContainer : lockedContainer).innerHTML += card;
  });
}

loadAchievements();

