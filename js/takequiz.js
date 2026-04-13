// Assuming firebase.js is already loaded
const db = firebase.firestore();
const userId = "anuj_sharma"; // You can replace with user authentication later

// Example quiz result after a student finishes:
function submitQuiz(quizCategory, score) {
  const quizRef = db.collection("quizResults").doc(userId);

  quizRef.get().then((doc) => {
    if (doc.exists) {
      // Update existing results
      quizRef.update({
        [`scores.${quizCategory}`]: score,
      });
    } else {
      // Create new result record
      quizRef.set({
        scores: { [quizCategory]: score },
      });
    }
  });

  alert(`✅ ${quizCategory} quiz completed! Your score: ${score}`);
  window.location.href = "career-predictor.html";
}

// Example call when quiz finishes
// submitQuiz("Mathematics", 80);
