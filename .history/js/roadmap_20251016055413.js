const db = firebase.firestore();
const userId = "anuj_sharma"; // Example user (replace with Auth ID)

// Skill Tracks with course details
const skillTracks = [
  {
    id: "web_dev",
    title: "Full Stack Web Development",
    level: "Beginner",
    description: "Learn to build websites and web apps using HTML, CSS, and JavaScript.",
    courses: [
      { title: "HTML Basics", duration: "30 min", link: "https://youtu.be/UB1O30fR-EE" },
      { title: "CSS Styling", duration: "45 min", link: "https://youtu.be/yfoY53QXEnI" },
      { title: "JavaScript Fundamentals", duration: "1 hr", link: "https://youtu.be/hdI2bqOjy3c" },
      { title: "React.js for Beginners", duration: "1.5 hr", link: "https://youtu.be/bMknfKXIFA8" },
    ],
  },
  {
    id: "ai_ml",
    title: "AI / Machine Learning",
    level: "Intermediate",
    description: "Understand AI concepts and create machine learning models.",
    courses: [
      { title: "Intro to Machine Learning", duration: "45 min", link: "https://youtu.be/GwIo3gDZCVQ" },
      { title: "Python for ML", duration: "1 hr", link: "https://youtu.be/_uQrJ0TkZlc" },
      { title: "Supervised Learning", duration: "1 hr", link: "https://youtu.be/0Lt9w-BxKFQ" },
      { title: "Neural Networks Basics", duration: "1.5 hr", link: "https://youtu.be/aircAruvnKk" },
    ],
  },
  {
    id: "data_analysis",
    title: "Data Analysis",
    level: "Beginner",
    description: "Learn how to analyze and visualize data using Excel and Python.",
    courses: [
      { title: "Excel Data Analysis", duration: "40 min", link: "https://youtu.be/9NUjHBNWe9M" },
      { title: "Intro to Pandas", duration: "50 min", link: "https://youtu.be/vmEHCJofslg" },
      { title: "Data Visualization with Matplotlib", duration: "1 hr", link: "https://youtu.be/OZOOLe2ihOQ" },
      { title: "SQL for Data Analysis", duration: "1 hr", link: "https://youtu.be/9Pzj7Aj25lw" },
    ],
  },
];

async function loadRoadmap() {
  const userDoc = await db.collection("userCourses").doc(userId).get();
  const userData = userDoc.exists ? userDoc.data() : {};
  const container = document.getElementById("roadmapContainer");
  container.innerHTML = "";

  skillTracks.forEach((track) => {
    const completedCount = track.courses.filter(
      (c) => userData[`${track.id}_${c.title}`]?.completed
    ).length;
    const progressPercent = (completedCount / track.courses.length) * 100;

    let coursesHTML = "";
    track.courses.forEach((course) => {
      const courseKey = `${track.id}_${course.title}`;
      const isCompleted = userData[courseKey]?.completed;

      coursesHTML += `
        <div class="p-5 border rounded-xl shadow-sm bg-white hover:shadow-lg transition">
          <div class="flex justify-between items-center">
            <div>
              <h4 class="font-semibold text-gray-800">${course.title}</h4>
              <p class="text-sm text-gray-500">${course.duration}</p>
              <a href="${course.link}" target="_blank" class="text-blue-600 text-sm hover:underline">
                Watch Tutorial ↗
              </a>
            </div>
            <button
              onclick="markCourseComplete('${track.id}', '${course.title}')"
              class="px-4 py-2 rounded-lg text-sm font-medium ${isCompleted ? 'bg-green-500 text-white' : 'bg-purple-600 text-white hover:bg-purple-700'} transition">
              ${isCompleted ? '✓ Completed' : 'Mark Complete'}
            </button>
          </div>
        </div>`;
    });

    const trackCard = `
      <div class="bg-white rounded-2xl p-6 shadow-md">
        <h2 class="text-2xl font-bold text-purple-700">${track.title}</h2>
        <p class="text-gray-600 mb-3">${track.description}</p>
        <p class="text-sm font-semibold text-gray-500">Level: ${track.level}</p>

        <div class="w-full bg-gray-200 h-3 rounded-full mt-3">
          <div class="h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600" style="width:${progressPercent}%;"></div>
        </div>
        <p class="text-sm mt-2 text-gray-500">${Math.round(progressPercent)}% completed</p>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          ${coursesHTML}
        </div>
      </div>`;
    container.innerHTML += trackCard;
  });
}

// Mark course as complete
async function markCourseComplete(trackId, courseTitle) {
  const key = `${trackId}_${courseTitle}`;
  const userRef = db.collection("userCourses").doc(userId);
  await userRef.set(
    {
      [key]: { completed: true, completedAt: new Date() },
    },
    { merge: true }
  );

  const statsRef = db.collection("userStats").doc(userId);
  await statsRef.set({ xp: firebase.firestore.FieldValue.increment(20) }, { merge: true });

  alert(`🎉 Great job! You completed "${courseTitle}"`);
  loadRoadmap();
}

loadRoadmap();
