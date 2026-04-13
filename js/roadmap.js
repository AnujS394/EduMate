import { db } from "./config/firebaseConfig.js";
import { collection, getDocs, updateDoc, doc } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";

const roadmapContainer = document.getElementById("roadmap");
const roadmapRef = collection(db, "roadmap");

// Load roadmap data dynamically from Firestore
export async function loadRoadmap() {
  const snapshot = await getDocs(roadmapRef);
  roadmapContainer.innerHTML = "";

  snapshot.forEach((docSnap) => {
    const item = docSnap.data();
    const div = document.createElement("div");

    div.className = `
      p-5 rounded-xl shadow-md border border-gray-700
      ${item.completed ? "bg-green-600" : "bg-gray-800 hover:bg-gray-700"} 
      transition-all duration-300
    `;

    div.innerHTML = `
      <h2 class="text-2xl font-semibold">${item.title}</h2>
      <p class="mt-1 text-gray-300">${item.description}</p>
      <button 
        class="mt-3 px-3 py-1 bg-blue-500 hover:bg-blue-600 rounded text-sm"
        onclick="toggleComplete('${docSnap.id}', ${item.completed})">
        ${item.completed ? "✅ Completed" : "Mark as Done"}
      </button>
    `;

    roadmapContainer.appendChild(div);
  });
}

// Update completion status
window.toggleComplete = async (id, status) => {
  const ref = doc(db, "roadmap", id);
  await updateDoc(ref, { completed: !status });
  loadRoadmap(); // refresh after update
};

// Initialize roadmap
loadRoadmap();
