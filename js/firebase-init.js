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

// Load config from config.js
if (!window.CONFIG || !window.CONFIG.FIREBASE) {
  throw new Error('It\'s running in the wrong environment - contact admin.');
}

const firebaseConfig = window.CONFIG.FIREBASE;

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };

// Also make available globally
window.auth = auth;
window.provider = provider;
