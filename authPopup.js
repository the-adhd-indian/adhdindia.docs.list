import { auth, provider } from "./firebase-init.js";
import {
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";


window.addEventListener("DOMContentLoaded", () => {
  // DOM Elements

  const accountPanel = document.getElementById("account-panel");
  const authModal = document.getElementById("auth-modal");
  const loginButton = document.getElementById("login-btn");
  const closeModalButton = document.getElementById("close-auth-modal");
  const authActionButton = document.getElementById("auth-action-btn");
  const toggleAuthMode = document.getElementById("toggle-auth-mode");
  const googleLoginButton = document.getElementById("google-login-button");
  const modalHeading = document.getElementById("auth-title");
  const emailField = document.getElementById("email-field");
  const passwordField = document.getElementById("password-field");
  const errorMessage = document.getElementById("auth-error");
  
  

  let isSignupMode = false;

  // Show Modal
  loginButton.addEventListener("click", () => {
    authModal.classList.remove("hidden");
  });

  // Close Modal
  closeModalButton.addEventListener("click", () => {
    authModal.classList.add("hidden");
  });

  // Close Modal When Clicking Outside
  authModal.addEventListener("click", (event) => {
    const modalContent = document.querySelector(".modal-content");
    if (!modalContent.contains(event.target)) {
        authModal.classList.add("hidden");
    }
  });

  // Toggle Between Signup and Login
  toggleAuthMode.addEventListener("click", () => {
    isSignupMode = !isSignupMode;
    modalHeading.textContent = isSignupMode ? "Signup" : "Login";
    authActionButton.textContent = isSignupMode ? "Signup" : "Login";
    emailField.placeholder = isSignupMode ? "Add your Email" : "Enter your Email";
    passwordField.placeholder = isSignupMode ? "Create a Password" : "Enter your Password";
    toggleAuthMode.textContent = isSignupMode ? "Login instead" : "Signup instead";
    errorMessage.classList.add("hidden");
  });

  // Handle Signup/Login
  authActionButton.addEventListener("click", async () => {
    const email = emailField.value.trim();
    const password = passwordField.value.trim();

    if (!email || !password) {
        errorMessage.textContent = "Please fill in both fields.";
        errorMessage.classList.remove("hidden");
        return;
    }

    try {
        if (isSignupMode) {
            // Signup with email and password
            await createUserWithEmailAndPassword(auth, email, password);
        } else {
            // Login with email and password
            await signInWithEmailAndPassword(auth, email, password);
        }
        authModal.classList.add("hidden");
        updateUI(auth.currentUser);
    } catch (error) {
        errorMessage.textContent = error.message;
        errorMessage.classList.remove("hidden");
    }
  });

  // Handle Google Login
  googleLoginButton.addEventListener("click", async () => {
    try {
        const result = await signInWithPopup(auth, provider);
        const user = result.user;
        authModal.classList.add("hidden");
        updateUI(user);
    } catch (error) {
        errorMessage.textContent = error.message;
        errorMessage.classList.remove("hidden");
    }
  });

  // Update UI with User Info
  function updateUI(user) {
    if (user) {
        accountPanel.innerHTML = `
            <button id="userIcon" class="btn">
                <img src="${user.photoURL || "assets/login.png"}" alt="User Icon" />
            </button>
            <div class="user-dropdown hidden">
                <img src="${user.photoURL || "assets/login.png"}" alt="User DP" />
                <p>${user.displayName || user.email}</p>
                <hr />
                <button id="logoutBtn">Log out</button>
            </div>
        `;

        const userIcon = document.getElementById("userIcon");
        const userDropdown = document.querySelector(".user-dropdown");
        const logoutBtn = document.getElementById("logoutBtn");

        // Toggle Dropdown
        userIcon.addEventListener("click", () => {
            userDropdown.classList.toggle("hidden");
        });

        // Logout
        logoutBtn.addEventListener("click", async () => {
            await signOut(auth);
            accountPanel.innerHTML = '<i class="bx bx-log-in"></i> Login / Signup';
            document.getElementById("login-btn").addEventListener("click", () => {
                authModal.classList.remove("hidden");
            });
        });
    }
  }

  // Monitor Authentication State
  onAuthStateChanged(auth, (user) => {
    if (user) {
        updateUI(user);
    } else {
        accountPanel.innerHTML = `<button id="login-btn" class="pill-btn">Login/Signup</button>`;
        document.getElementById("login-btn").addEventListener("click", () => {
            authModal.classList.remove("hidden");
        });
    }
  });
});