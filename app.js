import "./firebase-config.js";
addUser("Anuj Sharma", "Student");



fetch("http://localhost:5000/users")
  .then(res => res.json())
  .then(data => console.log(data));
// Handles theme toggle and UI-related features

function toggleTheme() {
  const body = document.body;
  const isDark = body.classList.contains("bg-gray-900");

  if (isDark) {
    // Switch to light theme
    body.classList.replace("bg-gray-900", "bg-gray-100");
    body.classList.replace("text-white", "text-gray-900");
  } else {
    // Switch to dark theme
    body.classList.replace("bg-gray-100", "bg-gray-900");
    body.classList.replace("text-gray-900", "text-white");
  }
}

window.toggleTheme = toggleTheme;
