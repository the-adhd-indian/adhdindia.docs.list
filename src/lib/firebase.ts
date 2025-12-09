// --- src/lib/firebase.ts ---
import { initializeApp, getApps, getApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  Auth
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBqfqMXeMytcrSxqDYm9w7CXX-VjXkQQco",
  authDomain: "adhd-power-apps.firebaseapp.com",
  projectId: "adhd-power-apps",
  storageBucket: "adhd-power-apps.firebasestorage.app",
  messagingSenderId: "886161183976",
  appId: "1:886161183976:web:a0297b0248d49cebdc655d"
};

// Initialize Firebase (avoid re-initialization in Next.js hot reload)
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth: Auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { app, auth, googleProvider };
