/**
 * Form-based modals handling for ADHD Friendly Psychs
 * Handles:
 * - Add Psych modal (YouForm embed)
 * - Add Review modal (multi-stage form)
 * - Update Info modal
 */

import { auth, provider } from "./firebase-init.js";
import {
  signInWithPopup,
  signInWithEmailAndPassword,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";

// YouForm embed modal handler
export function setupAddPsychModal() {
    const addPsychTrigger = document.getElementById('add-psych-trigger');
    const inlineAddPsychBtn = document.getElementById('inline-add-psych-btn');
    const mainAddBtn = document.getElementById('main-add-btn');
    const noResultsAddBtn = document.getElementById('no-results-add');
    
    const addPsychModal = document.getElementById('add-psych-modal');
    const closeAddPsychModal = document.getElementById('close-add-psych-modal');
    
    // Function to open the Add Psych modal
    const openAddPsychModal = (e) => {
        if (e) e.preventDefault();
        if (!addPsychModal) return;
        
        addPsychModal.classList.remove('hidden');
        
        // Focus the iframe for better accessibility
        setTimeout(() => {
            const iframe = addPsychModal.querySelector('iframe');
            if (iframe) iframe.focus();
        }, 300);
        
        // Play sound if available
        if (window.playClickSound) window.playClickSound();
    };
    
    // Function to close the modal
    const closeModal = () => {
        if (addPsychModal) addPsychModal.classList.add('hidden');
    };
    
    // Add click event listeners to all "Add a Psych" buttons
    if (addPsychTrigger) addPsychTrigger.addEventListener('click', openAddPsychModal);
    if (inlineAddPsychBtn) inlineAddPsychBtn.addEventListener('click', openAddPsychModal);
    if (mainAddBtn) mainAddBtn.addEventListener('click', openAddPsychModal);
    if (noResultsAddBtn) noResultsAddBtn.addEventListener('click', openAddPsychModal);
    
    // Close modal when close button is clicked
    if (closeAddPsychModal) {
        closeAddPsychModal.addEventListener('click', closeModal);
    }
    
    // Close modal when clicking outside the content
    if (addPsychModal) {
        addPsychModal.addEventListener('click', (e) => {
            if (e.target === addPsychModal) {
                closeModal();
            }
        });
    }

    // Add escape key functionality
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && addPsychModal && !addPsychModal.classList.contains('hidden')) {
            closeModal();
        }
    });
}

// Add Review Modal Functionality
export function initializeReviewModal() {
    // Store the current doctor's data when opening the modal
    let currentDoctorId = null;
    let currentDoctorData = null;
    let currentRating = 0;
    
    // Elements
    const reviewModal = document.getElementById("add-review-modal");
    const closeReviewBtn = document.getElementById("close-review-modal");
    const progressFill = document.getElementById("review-progress-fill");
    const stageIndicators = document.querySelectorAll(".stage-indicator");
    const loginSkipNotification = document.getElementById("login-skip-notification");
    
    // Auth stage elements
    const reviewAuthForm = document.getElementById("review-auth-form");
    const reviewAuthBtn = document.getElementById("review-auth-btn");
    const reviewGoogleBtn = document.getElementById("review-google-btn");
    const reviewAuthError = document.getElementById("review-auth-error");
    
    // Name stage elements
    const reviewerNameInput = document.getElementById("reviewer-name");
    const backToStage1Btn = document.getElementById("review-back-to-1");
    const continueToStage3Btn = document.getElementById("review-continue-to-3");
    
    // Review stage elements
    const reviewDoctorName = document.getElementById("review-doctor-name");
    const reviewDoctorDetails = document.getElementById("review-doctor-details");
    const reviewTextarea = document.getElementById("review-text");
    const reviewCharCount = document.getElementById("review-char-count");
    const stars = document.querySelectorAll(".star");
    const ratingText = document.getElementById("rating-text");
    const backToStage2Btn = document.getElementById("review-back-to-2");
    const submitReviewBtn = document.getElementById("review-submit-btn");
    
    // Success stage elements
    const reviewDoneBtn = document.getElementById("review-done-btn");
    
    // Functions to handle stage transitions
    function goToStage(stageNumber) {
        // Hide all stages
        document.querySelectorAll(".review-stage").forEach(stage => {
            stage.classList.add("hidden");
        });
        
        // Show the target stage
        if (stageNumber === "success") {
            const successStage = document.getElementById("review-stage-success");
            if (successStage) successStage.classList.remove("hidden");
            
            if (progressFill) progressFill.style.width = "100%";
            
            stageIndicators.forEach(indicator => {
                indicator.classList.add("active");
            });
        } else {
            const targetStage = document.getElementById(`review-stage-${stageNumber}`);
            if (targetStage) targetStage.classList.remove("hidden");
            
            // Update progress bar
            if (progressFill) progressFill.style.width = `${stageNumber * 33.33}%`;
            
            // Update stage indicators
            stageIndicators.forEach(indicator => {
                const stage = parseInt(indicator.getAttribute("data-stage") || "0");
                if (stage <= stageNumber) {
                    indicator.classList.add("active");
                } else {
                    indicator.classList.remove("active");
                }
            });
        }
    }
    
    // Show login skip notification
    function showLoginSkipNotification() {
        if (!loginSkipNotification) return;
        
        loginSkipNotification.classList.remove("hidden");
        
        // Automatically hide after 5 seconds
        setTimeout(() => {
            loginSkipNotification.classList.add("hidden");
        }, 5000);
    }
    
    /*
    // Add review button click handler - starting point for the review process
    document.addEventListener("click", function(event) {
        if (event.target.classList.contains("review-btn") || 
            event.target.closest(".review-btn")) {
            
            // Get the doctor card element
            const doctorCard = event.target.closest(".result-card");
            if (!doctorCard) {
                console.error("Could not find doctor card");
                return;
            }
            
            // Use a data attribute to store the MHP ID
            currentDoctorId = doctorCard.getAttribute("data-mhp-id");
            console.log("Doctor ID:", currentDoctorId);
            
            // Get doctor data (name, profession, etc.)
            try {
                const doctorDataAttr = doctorCard.getAttribute("data-doctor");
                if (!doctorDataAttr) {
                    console.error("No doctor data attribute found");
                    return;
                }
                
                currentDoctorData = JSON.parse(doctorDataAttr);
                console.log("Doctor data retrieved:", currentDoctorData);
                
                // Open the modal
                if (reviewModal) reviewModal.classList.remove("hidden");
                
                // Check if user is logged in
                if (auth?.currentUser) {
                    // User is logged in, skip to stage 2
                    console.log("User is logged in, skipping to stage 2");
                    showLoginSkipNotification();
                    prepareStage2();
                    goToStage(2);
                } else {
                    // Reset and go to stage 1 (auth)
                    console.log("User not logged in, starting at stage 1");
                    resetReviewForm();
                    goToStage(1);
                }
                
                // Play click sound
                if (window.playClickSound) window.playClickSound();
                
            } catch (err) {
                console.error("Error parsing doctor data:", err);
            }
        }
    });*/
    
    // Close modal when clicking the close button
    if (closeReviewBtn) {
        closeReviewBtn.addEventListener("click", () => {
            if (reviewModal) reviewModal.classList.add("hidden");
            resetReviewForm();
        });
    }
    
    // Close modal when clicking outside
    if (reviewModal) {
        reviewModal.addEventListener("click", (event) => {
            if (event.target === reviewModal) {
                reviewModal.classList.add("hidden");
                resetReviewForm();
            }
        });
    }
    
    // Handle auth stage
    if (reviewAuthBtn) {
        reviewAuthBtn.addEventListener("click", async () => {
            const emailField = document.getElementById("review-email-field");
            const passwordField = document.getElementById("review-password-field");
            
            const email = emailField?.value || "";
            const password = passwordField?.value || "";
            
            if (!email || !password) {
                if (reviewAuthError) {
                    reviewAuthError.textContent = "Please enter your email and password.";
                    reviewAuthError.classList.remove("hidden");
                }
                return;
            }
            
            try {
                await signInWithEmailAndPassword(auth, email, password);
                prepareStage2();
                goToStage(2);
            } catch (error) {
                console.error("Login error:", error);
                if (reviewAuthError) {
                    reviewAuthError.textContent = "Login failed. Please check your credentials.";
                    reviewAuthError.classList.remove("hidden");
                }
                if (window.playErrorSound) window.playErrorSound();
            }
        });
    }
    
    // Google sign-in
    if (reviewGoogleBtn) {
        reviewGoogleBtn.addEventListener("click", async () => {
            try {
                await signInWithPopup(auth, provider);
                prepareStage2();
                goToStage(2);
            } catch (error) {
                console.error("Google login error:", error);
                if (reviewAuthError) {
                    reviewAuthError.textContent = "Google login failed. Please try again.";
                    reviewAuthError.classList.remove("hidden");
                }
                if (window.playErrorSound) window.playErrorSound();
            }
        });
    }
    
    // Prepare stage 2 (display name)
    function prepareStage2() {
        if (!reviewerNameInput) return;
        
        // If user has a display name, pre-fill it
        if (auth?.currentUser?.displayName) {
            reviewerNameInput.value = auth.currentUser.displayName;
        } else if (auth?.currentUser?.email) {
            // Try to extract a name from the email
            const email = auth.currentUser.email;
            const nameFromEmail = email.split("@")[0];
            reviewerNameInput.value = nameFromEmail;
        }
    }
    
    // Handle stage 2 navigation
    if (backToStage1Btn) {
        backToStage1Btn.addEventListener("click", () => {
            goToStage(1);
        });
    }
    
    if (continueToStage3Btn && reviewerNameInput) {
        continueToStage3Btn.addEventListener("click", () => {
            if (!reviewerNameInput.value.trim()) {
                reviewerNameInput.focus();
                reviewerNameInput.classList.add("error");
                return;
            }
            
            // Prepare stage 3
            prepareStage3();
            goToStage(3);
        });
    }
    
    // Prepare stage 3 (review form)
    function prepareStage3() {
        if (!currentDoctorData) {
            console.error("No doctor data available for stage 3");
            return;
        }
        
        // Set doctor info in the preview area
        if (reviewDoctorName) {
            reviewDoctorName.textContent = `${currentDoctorData[6] || ''} ${currentDoctorData[7] || ''} ${currentDoctorData[8] || ''} ${currentDoctorData[9] || ''}`.trim();
        }
        
        if (reviewDoctorDetails) {
            reviewDoctorDetails.textContent = `${currentDoctorData[10] || ''} • ${currentDoctorData[12] || ''} • ${
                (() => {
                    const mode = currentDoctorData[20];
                    if (Array.isArray(mode)) {
                        return mode.join('/');
                    } else if (typeof mode === 'string') {
                        try {
                            const parsed = JSON.parse(mode);
                            return Array.isArray(parsed) ? parsed.join('/') : mode;
                        } catch {
                            return mode;
                        }
                    }
                    return 'N/A';
                })()
            }`;
        }
        
        // Reset rating and review text
        resetRating();
        if (reviewTextarea) {
            reviewTextarea.value = "";
            updateCharCount();
        }
    }
    
    // Character counter for review text
    if (reviewTextarea) {
        reviewTextarea.addEventListener("input", updateCharCount);
    }
    
    function updateCharCount() {
        if (!reviewTextarea || !reviewCharCount) return;
        
        const count = reviewTextarea.value.length;
        reviewCharCount.textContent = `${count}/500`;
        
        if (count > 500) {
            reviewTextarea.classList.add("error");
            reviewCharCount.classList.add("error");
        } else {
            reviewTextarea.classList.remove("error");
            reviewCharCount.classList.remove("error");
        }
    }
    
    // Star rating functionality
    stars.forEach(star => {
        star.addEventListener("click", () => {
            const value = parseInt(star.getAttribute("data-value") || "0");
            setRating(value);
        });
    });
    
    function setRating(value) {
        currentRating = value;
        
        // Update star appearance
        stars.forEach(star => {
            const starValue = parseInt(star.getAttribute("data-value") || "0");
            if (starValue <= value) {
                star.classList.add("selected");
                const starIcon = star.querySelector("i");
                if (starIcon) starIcon.className = "bx bxs-star";
            } else {
                star.classList.remove("selected");
                const starIcon = star.querySelector("i");
                if (starIcon) starIcon.className = "bx bx-star";
            }
        });
        
        // Update rating text
        if (ratingText) {
            const ratingTexts = [
                "",
                "Poor - Not recommended",
                "Fair - Has issues",
                "Good - Meets expectations",
                "Very good - Recommended",
                "Excellent - Highly recommended"
            ];
            
            ratingText.textContent = ratingTexts[value] || "Select your rating";
            ratingText.classList.remove("error");
        }
    }
    
    function resetRating() {
        currentRating = 0;
        stars.forEach(star => {
            star.classList.remove("selected");
            const starIcon = star.querySelector("i");
            if (starIcon) starIcon.className = "bx bx-star";
        });
        if (ratingText) ratingText.textContent = "Select your rating";
    }
    
    // Handle stage 3 navigation
    if (backToStage2Btn) {
        backToStage2Btn.addEventListener("click", () => {
            goToStage(2);
        });
    }
    
    // Submit review
    if (submitReviewBtn && reviewTextarea) {
        submitReviewBtn.addEventListener("click", async () => {
            // Validate review text
            if (!reviewTextarea.value.trim()) {
                reviewTextarea.classList.add("error");
                reviewTextarea.focus();
                if (window.playErrorSound) window.playErrorSound();
                return;
            }
            
            // Validate rating
            if (currentRating === 0) {
                if (ratingText) ratingText.classList.add("error");
                if (window.playErrorSound) window.playErrorSound();
                return;
            }
            
            // Get selected traits
            const traits = [];
            if (document.getElementById("adhd-understanding")?.checked) traits.push("understands-adhd");
            if (document.getElementById("adhd-listens")?.checked) traits.push("good-listener");
            if (document.getElementById("adhd-patience")?.checked) traits.push("patient");
            
            // Prepare review data
            const reviewData = {
                doctorId: currentDoctorId,
                reviewerName: reviewerNameInput?.value.trim() || 'Anonymous',
                reviewerEmail: auth?.currentUser?.email || '',
                rating: currentRating,
                reviewText: reviewTextarea.value.trim(),
                traits: traits,
                timestamp: new Date().toISOString()
            };
            
            try {
                // Submit the review to the backend
                console.log("Submitting review:", reviewData);
                
                // TODO: Connect to your backend submission function
                // Example: await submitReview(reviewData);
                
                // Show success state
                goToStage("success");
                if (window.playSuccessSound) window.playSuccessSound();
            } catch (error) {
                console.error("Error submitting review:", error);
                alert("There was an error submitting your review. Please try again.");
                if (window.playErrorSound) window.playErrorSound();
            }
        });
    }
    
    // Done button (after successful submission)
    if (reviewDoneBtn) {
        reviewDoneBtn.addEventListener("click", () => {
            if (reviewModal) reviewModal.classList.add("hidden");
            resetReviewForm();
        });
    }
    
    // Reset the form
    function resetReviewForm() {
        // Reset email and password fields
        const emailField = document.getElementById("review-email-field");
        const passwordField = document.getElementById("review-password-field");
        
        if (emailField) emailField.value = "";
        if (passwordField) passwordField.value = "";
        
        // Reset other form elements
        if (reviewerNameInput) reviewerNameInput.value = "";
        if (reviewTextarea) reviewTextarea.value = "";
        if (reviewAuthError) reviewAuthError.classList.add("hidden");
        if (loginSkipNotification) loginSkipNotification.classList.add("hidden");
        
        // Reset rating
        resetRating();
        
        // Uncheck trait checkboxes
        const traitIds = ["adhd-understanding", "adhd-listens", "adhd-patience"];
        traitIds.forEach(id => {
            const checkbox = document.getElementById(id);
            if (checkbox && 'checked' in checkbox) checkbox.checked = false;
        });
    }
}

// Initialize Update Info modal
export function initializeUpdateInfoModal() {
    // Add event delegation for update buttons
    document.addEventListener("click", function(event) {
        if (event.target.classList.contains("update-btn") || 
            event.target.closest(".update-btn")) {
            
            const button = event.target.closest(".update-btn");
            const doctorCard = button.closest(".result-card");
            const updateInfoModal = document.getElementById("update-info-modal");
            
            if (!doctorCard || !updateInfoModal) return;
            
            try {
                // Get doctor data from data attribute
                const doctorData = JSON.parse(doctorCard.getAttribute("data-doctor"));
                populateUpdateModal(doctorData);
                updateInfoModal.classList.remove("hidden");
                
                if (window.playClickSound) window.playClickSound();
            } catch (err) {
                console.error("Error processing doctor data for update:", err);
            }
        }
    });
    
    // Close modal controls
    const closeUpdateModalBtn = document.getElementById("close-update-modal");
    const updateInfoModal = document.getElementById("update-info-modal");
    
    if (closeUpdateModalBtn) {
        closeUpdateModalBtn.addEventListener("click", () => {
            if (updateInfoModal) updateInfoModal.classList.add("hidden");
        });
    }
    
    if (updateInfoModal) {
        updateInfoModal.addEventListener("click", (e) => {
            if (e.target === updateInfoModal) {
                updateInfoModal.classList.add("hidden");
            }
        });
    }
    
    // Populate the update modal with doctor information
    function populateUpdateModal(doctorData) {
        const updateDoctorName = document.getElementById("update-doctor-name");
        const updateDoctorDetails = document.getElementById("update-doctor-details");
        const updateContactInput = document.getElementById("update-contact");
        
        if (updateDoctorName) {
            updateDoctorName.textContent = `${doctorData[4] || ''} ${doctorData[5] || ''} ${doctorData[6] || ''} ${doctorData[7] || ''}`.trim();
        }
        
        if (updateDoctorDetails) {
            updateDoctorDetails.textContent = `${doctorData[9] || ''} • ${doctorData[8] || ''} • ${doctorData[10] === "Both" ? "Online/Offline" : doctorData[10] || ''}`;
        }
        
        if (updateContactInput) {
            updateContactInput.value = doctorData[13] || "";
        }
    }
    
    // Add form submission handler
    const updateForm = document.getElementById("update-form");
    if (updateForm) {
        updateForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            
            // Here you would handle form submission by sending data to your backend
            // For now, just show a success message and close the modal
            alert("Thank you for submitting an update. Our team will review it shortly.");
            
            if (updateInfoModal) updateInfoModal.classList.add("hidden");
            if (window.playSuccessSound) window.playSuccessSound();
        });
    }
}

// Initialize all modals
export function initializeModals() {
    console.log('Initializing form-based modals...');
    setupAddPsychModal();
    initializeReviewModal();
    initializeUpdateInfoModal();
    console.log('All modals initialized');
}



// Execute when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeModals);