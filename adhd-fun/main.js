import { auth, provider } from "./firebase-init.js";
import {
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";

window.addEventListener("DOMContentLoaded", () => {
  const authModal = document.getElementById("auth-modal");
  const loginButton = document.getElementById("login-button");
  const googleLoginButton = document.getElementById("google-login-button");
  const closeModalButton = document.getElementById("close-modal-button");
  const authActionButton = document.getElementById("auth-action-button");
  const toggleAuthMode = document.getElementById("toggle-auth-mode");
  const modalHeading = document.getElementById("modal-heading");
  const errorMessage = document.getElementById("error-message");
  const emailField = document.getElementById("email-field");
  const passwordField = document.getElementById("password-field");
  const authContainer = document.getElementById("authContainer");
  const modalContent = document.getElementById("modal-content");

  let isSignupMode = true; // Tracks whether the modal is in Signup or Login mode

  // Show the modal when "Login / Signup" is clicked
  loginButton.addEventListener("click", () => {
    authModal.classList.remove("hidden");
    resetModal();
  });

  // Close the modal when the close button is clicked
  closeModalButton.addEventListener("click", () => {
    authModal.classList.add("hidden");
  });

  // Close the modal when clicking outside the modal content
  authModal.addEventListener("click", (event) => {
    if (!modalContent.contains(event.target)) {
      authModal.classList.add("hidden");
    }
  });

  // Toggle between Signup and Login modes
  toggleAuthMode.addEventListener("click", () => {
    isSignupMode = !isSignupMode;
    modalHeading.textContent = isSignupMode ? "Signup" : "Login";
    authActionButton.textContent = isSignupMode ? "Signup Now" : "Login";
    toggleAuthMode.textContent = isSignupMode ? "Login instead" : "Signup instead";
    errorMessage.classList.add("hidden"); // Hide error message when switching modes
  });

  // Handle Signup or Login action
  authActionButton.addEventListener("click", async () => {
    const email = emailField.value;
    const password = passwordField.value;

    if (!email || !password) {
      errorMessage.textContent = "Please fill in both fields.";
      errorMessage.classList.remove("hidden");
      return;
    }

    try {
      if (isSignupMode) {
        // Signup logic
        const result = await createUserWithEmailAndPassword(auth, email, password);
        const user = result.user;
        updateUI(user);
      } else {
        // Login logic
        const result = await signInWithEmailAndPassword(auth, email, password);
        const user = result.user;
        updateUI(user);
      }
      authModal.classList.add("hidden"); // Close the modal on success
    } catch (error) {
      console.error("Authentication error:", error);
      errorMessage.textContent = "Wrong email or password.";
      errorMessage.classList.remove("hidden");
    }
  });

  // Handle Google Login
  googleLoginButton.addEventListener("click", async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      updateUI(user);
      authModal.classList.add("hidden"); // Close the modal
    } catch (error) {
      console.error("Error during Google login:", error);
    }
  });

  // Update UI with user info
  function updateUI(user) {
    authContainer.innerHTML = `
      <div class="user-dropdown">
        <button id="userIcon" class="user-icon">
          <img src="${user.photoURL || "default-icon.png"}" alt="User Icon" />
        </button>
        <div id="userDropdown" class="dropdown hidden">
          <img src="${user.photoURL || "default-icon.png"}" alt="User DP" class="dropdown-dp" />
          <p>${user.displayName || user.email}</p>
          <hr />
          <button id="logoutBtn">Log out</button>
        </div>
      </div>
    `;

    // Add dropdown toggle functionality
    const userIcon = document.getElementById("userIcon");
    const userDropdown = document.getElementById("userDropdown");
    const logoutBtn = document.getElementById("logoutBtn");

    userIcon.addEventListener("click", (e) => {
      e.stopPropagation();
      userDropdown.classList.toggle("hidden");
    });

    document.addEventListener("click", () => {
      userDropdown.classList.add("hidden");
    });

    logoutBtn.addEventListener("click", async () => {
      try {
        await signOut(auth);
        authContainer.innerHTML = `<button id="login-button">Login / Signup</button>`;
        setupLoginButton(); // Reinitialize login button
      } catch (error) {
        console.error("Logout failed:", error);
      }
    });
  }

  // Reset modal fields and state
  function resetModal() {
    emailField.value = "";
    passwordField.value = "";
    errorMessage.classList.add("hidden");
    isSignupMode = true;
    modalHeading.textContent = "Signup";
    authActionButton.textContent = "Signup Now";
    toggleAuthMode.textContent = "Login instead";
  }

  // Monitor authentication state changes
  onAuthStateChanged(auth, (user) => {
    if (user) {
      updateUI(user);
    }
  });
});