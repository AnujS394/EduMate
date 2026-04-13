// Import Firebase SDK (v9+)
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getFirestore, collection, getDocs, addDoc } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

// Your Firebase Config


// Initialize
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);





const firebaseConfig = {
  apiKey: "AIza...YOUR_KEY...",
  authDomain: "yourapp.firebaseapp.com",
  projectId: "yourapp",
  storageBucket: "yourapp.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abc123"
};
firebase.initializeApp(firebaseConfig);
