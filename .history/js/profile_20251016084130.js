// js/profile.js
import { auth, db, getCurrentUid, getUserDoc, doc, setDoc, updateDoc, onSnapshot } from "./firebase1.js";

const loadingEl = document.getElementById("loading");
const avatarEl = document.getElementById("avatar");
const displayNameEl = document.getElementById("displayName");
const userTypeBadge = document.getElementById("userTypeBadge");
const xpBadge = document.getElementById("xpBadge");

const inputName = document.getElementById("inputName");
const inputEmail = document.getElementById("inputEmail");
const inputGrade = document.getElementById("inputGrade");
const inputSubjects = document.getElementById("inputSubjects");

const editToggle = document.getElementById("editToggle");
const editButtons = document.getElementById("editButtons");
const cancelBtn = document.getElementById("cancelBtn");
const saveBtn = document.getElementById("saveBtn");

const selectTheme = document.getElementById("selectTheme");
const switchNotifications = document.getElementById("switchNotifications");
const switchVoice = document.getElementById("switchVoice");
const notificationsLabel = document.getElementById("notificationsLabel");
const voiceLabel = document.getElementById("voiceLabel");

let currentUid = null;
let localData = null;

// show/hide loading
function setLoading(show) {
  loadingEl.classList.toggle("hidden", !show);
}

// helper to set avatar color & initial
function setAvatar(name) {
  const initial = (name && name[0]) ? name[0].toUpperCase() : "U";
  avatarEl.textContent = initial;

  // pick deterministic color based on char code
  const colors = ["#6366f1","#8b5cf6","#06b6d4","#f97316","#ef4444","#10b981"];
  const idx = initial.charCodeAt(0) % colors.length;
  avatarEl.style.background = colors[idx];
}

// Fill UI from data
function fillUI(data) {
  localData = data || {};
  displayNameEl.textContent = data.full_name || "Unnamed User";
  userTypeBadge.textContent = data.user_type || "Student";
  xpBadge.textContent = `${data.xp_points || 0} XP`;

  inputName.value = data.full_name || "";
  inputEmail.value = data.email || "";
  inputGrade.value = data.grade_level || "";
  inputSubjects.value = (data.subjects || []).join(", ");

  selectTheme.value = data.preferences?.theme || "light";
  switchNotifications.checked = data.preferences?.notifications !== false;
  switchVoice.checked = !!data.preferences?.voice_input;

  notificationsLabel.textContent = switchNotifications.checked ? "On" : "Off";
  voiceLabel.textContent = switchVoice.checked ? "On" : "Off";

  setAvatar(data.full_name);
}

// Listen to preference changes and update Firestore immediately
function wirePreferenceHandlers(uid) {
  selectTheme.addEventListener("change", async () => {
    await updatePreferences(uid, { theme: selectTheme.value });
  });

  switchNotifications.addEventListener("change", async () => {
    notificationsLabel.textContent = switchNotifications.checked ? "On" : "Off";
    await updatePreferences(uid, { notifications: switchNotifications.checked });
  });

  switchVoice.addEventListener("change", async () => {
    voiceLabel.textContent = switchVoice.checked ? "On" : "Off";
    await updatePreferences(uid, { voice_input: switchVoice.checked });
  });
}

async function updatePreferences(uid, patch) {
  try {
    const userRef = doc(db, "users", uid);
    await updateDoc(userRef, { preferences: { ...(localData.preferences || {}), ...patch }, updatedAt: new Date() });
    // local snapshot will update UI via onSnapshot listener
  } catch (err) {
    console.error("Failed to update preferences", err);
  }
}

function setEditing(enabled) {
  const inputs = [inputName, inputGrade, inputSubjects];
  inputs.forEach(i => i.disabled = !enabled);
  editButtons.classList.toggle("hidden", !enabled);
  editToggle.textContent = enabled ? "Cancel" : "Edit";
}

editToggle.addEventListener("click", () => {
  const editing = editToggle.textContent !== "Edit";
  setEditing(!editing);
});

cancelBtn.addEventListener("click", () => {
  // rollback UI
  fillUI(localData);
  setEditing(false);
});

saveBtn.addEventListener("click", async () => {
  if (!currentUid) return;
  setLoading(true);
  try {
    const userRef = doc(db, "users", currentUid);
    const subjectsArr = inputSubjects.value.split(",").map(s => s.trim()).filter(Boolean);
    await updateDoc(userRef, {
      full_name: inputName.value,
      grade_level: inputGrade.value,
      subjects: subjectsArr,
      updatedAt: new Date()
    });
    setEditing(false);
  } catch (err) {
    // if doc doesn't exist, create it
    try {
      const subjectsArr = inputSubjects.value.split(",").map(s => s.trim()).filter(Boolean);
      const userRef = doc(db, "users", currentUid);
      await setDoc(userRef, {
        full_name: inputName.value,
        email: inputEmail.value || null,
        grade_level: inputGrade.value,
        subjects: subjectsArr,
        preferences: { theme: selectTheme.value, notifications: switchNotifications.checked, voice_input: switchVoice.checked },
        xp_points: 0,
        user_type: "Student",
        createdAt: new Date(),
        updatedAt: new Date()
      });
    } catch (e) {
      console.error("Failed to create user doc:", e);
    }
  } finally {
    setLoading(false);
  }
});

async function init() {
  setLoading(true);
  try {
    currentUid = await getCurrentUid();
    // listen realtime to user doc
    const userRef = doc(db, "users", currentUid);
    onSnapshot(userRef, (snap) => {
      if (snap.exists()) {
        const data = snap.data();
        fillUI({ email: auth.currentUser?.email || null, ...data });
      } else {
        // if no doc, set a default skeleton (so UI is populated)
        const defaultData = {
          full_name: auth.currentUser?.displayName || "User",
          user_type: "Student",
          xp_points: 0,
          grade_level: "",
          subjects: [],
          preferences: { theme: "light", notifications: true, voice_input: false }
        };
        fillUI({ email: auth.currentUser?.email || null, ...defaultData });
      }
    });

    wirePreferenceHandlers(currentUid);
  } catch (err) {
    console.error("Init error:", err);
  } finally {
    setLoading(false);
  }
}

init();
