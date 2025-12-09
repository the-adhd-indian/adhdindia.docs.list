// --- firebase-init.js ---
import { initializeApp} from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import {
  getAuth,
  signInWithPopup,
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBqfqMXeMytcrSxqDYm9w7CXX-VjXkQQco",
  authDomain: "adhd-power-apps.firebaseapp.com",
  projectId: "adhd-power-apps",
  storageBucket: "adhd-power-apps.firebasestorage.app",
  messagingSenderId: "886161183976",
  appId: "1:886161183976:web:a0297b0248d49cebdc655d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };

// Also make available globally
window.auth = auth;
window.provider = provider;
