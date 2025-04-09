import { fetchDropdownData, fetchDoctorsData } from "./sheetFuncs.js";


window.addEventListener("DOMContentLoaded", async () => {
    const cityDropdown = document.getElementById("city-select");
    const professionDropdown = document.getElementById("profession-select");
    const modeDropdown = document.getElementById("mode-select");
    const searchButton = document.getElementById("search-btn");
    const resultsContainer = document.getElementById("results-container");
    const warningText = document.getElementById("filter-warning");

    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const mainNav = document.querySelector(".main-nav");

    // Populate dropdowns on page load
    const dropdownData = await fetchDropdownData();
    populateDropdowns(dropdownData);

    const mainSearchBtn = document.getElementById("main-search-btn");
    if (mainSearchBtn) {
        mainSearchBtn.addEventListener('click', () => {
            // Find the search section
            const searchSection = document.getElementById("search-section");
            if (searchSection) {
                // Smooth scroll to the section
                searchSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                
                // Optional: Focus on the first dropdown for better UX
                setTimeout(() => {
                    const cityDropdown = document.getElementById("city-select");
                    if (cityDropdown) cityDropdown.focus();
                }, 800);
                
                // Play sound if available
                if (window.playClickSound) window.playClickSound();
            }
        });
    }
    
    // Handle search button click
    searchButton.addEventListener("click", async () => {    
        const filters = {
            city: cityDropdown.value,
            profession: professionDropdown.value,
            mode: modeDropdown.value,
        };

        if (!filters.city || !filters.profession || !filters.mode) {
            warningText.textContent = "Please select all filters.";
            warningText.classList.remove("hidden");
            setTimeout(() => {
                warningText.classList.add("hidden");
            }, 5000); // Hide warning after 3 seconds
            return;
        }

        if (filters.city === "Any" && filters.profession === "Any" && filters.mode === "Any") {
            warningText.textContent = "Please select at least one filter.";
            warningText.classList.remove("hidden");
            setTimeout(() => {
                warningText.classList.add("hidden");
            }, 5000); // Hide warning after 3 seconds
            return;
        }

        // Hide warning if filters are valid
        warningText.classList.add("hidden");


        // Show Loading spinner
        resultsContainer.innerHTML = `
            <div class="loading-spinner active" id="search-spinner"></div>
        `;

        // Launch confetti animation
        if (window.launchConfetti) {
            window.launchConfetti();
        }

        // Fetch filtered doctors
        const doctorsWithReviews = await fetchDoctorsData(filters);
        displayDoctors(doctorsWithReviews);
    });

    // Populate dropdowns
    function populateDropdowns(data) {
        populateDropdown(cityDropdown, data.cities);
        populateDropdown(professionDropdown, data.professions);
        populateDropdown(modeDropdown, data.modes);
    }

    function populateDropdown(dropdown, items) {
        items.forEach(item => {
            const option = document.createElement("option");
            option.value = item;
            option.textContent = item;
            dropdown.appendChild(option);
        });
    }
    

    // Display doctors
    async function displayDoctors(doctorsWithReviews) {
        resultsContainer.innerHTML = ""; // Clear previous results

        if (doctorsWithReviews.length === 0) {
            resultsContainer.innerHTML = `
                <div class="empty-state">
                    <img src="assets/illustrations/no-results.png" alt="No Results" aria-hidden="true" />
                    <h3>No Results Found</h3>
                    <p>Try adjusting your filters or search criteria.</p>
                </div>
            `;
            return;
        }

        
        //Update results count if you have the element
        const resultsCount = document.getElementById("results-count");
        if (resultsCount) {
            resultsCount.textContent = `${doctorsWithReviews.length} Psych${doctorsWithReviews.length > 1 ? "s" : ""} found`;
        }


        doctorsWithReviews.forEach(({ doctor, reviews }) => {
            const doctorCard = createDoctorCard(doctor, reviews);
            resultsContainer.appendChild(doctorCard);
        });
    }

    // Create doctor card
    function createDoctorCard(doctor, reviews) {
        const card = document.createElement("div");
        card.classList.add("result-card");
        
        // Add data attributes to access the individual card details later
        card.setAttribute("data-mhp-id", doctor[0]); // MHP ID
        card.setAttribute("data-doctor", JSON.stringify(doctor));
        
        card.innerHTML = `
            <div class="doctor-details">
                <div class="details-container">
                    <h4>${doctor[4]} ${doctor[5]} ${doctor[6]} ${doctor[7]}</h4> <!-- Doctor Name -->
                    <p>Profession: ${doctor[9]}</p> <!-- Profession -->
                    <p>City: ${doctor[8]}</p> <!-- City -->
                    <p class="contact"> <b>Contact:</b> ${doctor[13]}</p> <!-- Contact Number -->
                </div>
                <div class="actions-container">
                    <p class="mode"><b>Mode:</b>
                        ${doctor[10] === "Both" ? "Online / Offline" : doctor[10]}    
                    </p> 
                    <!-- Consultation Mode -->
                    <div class="button-container">
                        <button class="review-btn">Add Review</button> <!-- Opens a popup for doctor review -->
                        <button class="update-btn">Update Info</button> <!-- Opens a popup for updating details -->
                    </div>
                </div>
            </div>
            <div class="reviews-wrapper">    
                <div class="reviews-container">
                    ${reviews.map((review, index) => 
                        `<div class="review" id="review-${index}">
                            <p><b>Review:</b></p>
                            <p>
                                <div class="review-quote-icon"><i class='bx bxs-quote-alt-left'></i></div>
                                ${review[9]}
                            </p>
                            <span class="show-more-link">Show More</span>
                        </div>`
                    ).join("")}
                    ${reviews.length > 1 ? `<span class="scroll-indicator"><i class='bx bx-chevron-right'></i></span>` : ""}
                    ${reviews.length > 0 ? `<button class="show-all-reviews">Show All Reviews</button>` : ""}
                </div>
            </div>
        `;
        
        // Get the doctor's full name for the modal
        const doctorName = `${doctor[4]} ${doctor[5]} ${doctor[6]} ${doctor[7]}`.trim();

        // Get elements for modal interactions
        const reviewElements = card.querySelectorAll(".review");
        const reviewsContainer = card.querySelector(".reviews-container");
        const scrollIndicator = card.querySelector(".scroll-indicator");
        const showAllReviewsBtn = card.querySelector(".show-all-reviews");
        
        // Setup review interactions

        setupReviewInteractions(reviewElements);
        setupShowAllReviews(showAllReviewsBtn, reviews, doctorName);
        setupScrollIndicator(reviewsContainer, scrollIndicator);

        return card;

        // Function to setup review interactions
        function setupReviewInteractions(reviewElements) {
            reviewElements.forEach((review, index) => {
                const reviewText = review.querySelector("p:nth-of-type(2)");
                const showMoreLink = review.querySelector(".show-more-link");

                // Show "Show More" link if text is truncated
                if (reviewText && reviewText.scrollHeight > reviewText.clientHeight) {
                    showMoreLink.style.visibility = "visible";
                }

                // Handle "Show More" link click
                showMoreLink.addEventListener('click', (e) => {
                    e.stopPropagation(); // Prevent bubbling to review click handler
                    expandReview(review);
                });

                // Add click handler for the entire review card
                review.addEventListener('click', () => {
                    expandReview(review);
                });
            });
        }

        // Local function to set up "Show All Reviews" button
        function setupShowAllReviews(showAllReviewsBtn, reviews, doctorName) {
            if (!showAllReviewsBtn) return;
            
            showAllReviewsBtn.addEventListener('click', () => {
                // Create modal for all reviews
                const reviewsModal = document.createElement('div');
                reviewsModal.className = 'reviews-modal';
                
                // Create modal content
                reviewsModal.innerHTML = `
                    <div class="reviews-modal-content">
                        <div class="reviews-modal-header">
                            <h3>${doctorName}: Reviews</h3>
                            <button class="reviews-modal-close">&times;</button>
                        </div>
                        <div class="reviews-modal-body">
                            ${reviews.map(review => 
                                `<div class="modal-review">
                                    <p>${review[9]}</p>
                                </div>`
                            ).join('')}
                        </div>
                    </div>
                `;
                
                // Add to document
                document.body.appendChild(reviewsModal);
                
                // Handle close button
                const closeBtn = reviewsModal.querySelector('.reviews-modal-close');
                closeBtn.addEventListener('click', () => {
                    document.body.removeChild(reviewsModal);
                });
                
                // Close on outside click
                reviewsModal.addEventListener('click', (e) => {
                    if (e.target === reviewsModal) {
                        document.body.removeChild(reviewsModal);
                    }
                });

                // Play sound if available
                if (window.playClickSound) window.playClickSound();
            });
        }
        
        // Local function to set up scroll indicator
        function setupScrollIndicator(reviewsContainer, scrollIndicator) {
            if (!reviewsContainer || !scrollIndicator) return;
            
            // Check if horizontal scrolling is possible
            if (reviewsContainer.scrollWidth <= reviewsContainer.clientWidth) {
                scrollIndicator.style.display = 'none';
            } else {
                // Handle scroll events to hide indicator when at the end
                reviewsContainer.addEventListener('scroll', () => {
                    const isAtEnd = reviewsContainer.scrollLeft + reviewsContainer.clientWidth >= reviewsContainer.scrollWidth - 10;
                    scrollIndicator.style.opacity = isAtEnd ? '0' : '0.8';
                });
            }
        }
        
        // Local function to expand individual review
        function expandReview(review) {
            // Create an overlay for click capture
            const overlay = document.createElement('div');
            overlay.className = 'review-overlay';
            document.body.appendChild(overlay);
            
            // Add expanded class
            review.classList.add('expanded');
            
            // Close on outside click
            const closeExpandedReview = e => {
                if (!review.contains(e.target)) {
                    review.classList.remove('expanded');
                    document.body.removeChild(overlay);
                    document.removeEventListener('click', closeExpandedReview);
                }
            };
            
            setTimeout(() => {
                document.addEventListener('click', closeExpandedReview);
            }, 10);
        }
    }




    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
          mainNav.classList.toggle('mobile-nav-open');
          mobileMenuBtn.classList.toggle('active');
        });
    }



    function setupComingSoonFeatures() {
        // Feature coming soon notification
        function showComingSoonToast(feature) {
            // Create toast notification
            const toast = document.createElement('div');
            toast.className = 'toast-notification';
            toast.innerHTML = `
                <div class="toast-content">
                    <i class='bx bx-time-five'></i>
                    <span>${feature} feature will be added soon!</span>
                </div>
                <button class="toast-close">
                    <i class='bx bx-x'></i>
                </button>
            `;
            
            document.body.appendChild(toast);
            
            // Add animation class after small delay (for animation to work)
            setTimeout(() => {
                toast.classList.add('active');
            }, 10);
            
            // Auto remove after 4 seconds
            setTimeout(() => {
                toast.classList.remove('active');
                setTimeout(() => {
                    document.body.removeChild(toast);
                }, 300); // Wait for exit animation
            }, 4000);
            
            // Close button functionality
            const closeBtn = toast.querySelector('.toast-close');
            closeBtn.addEventListener('click', () => {
                toast.classList.remove('active');
                setTimeout(() => {
                    document.body.removeChild(toast);
                }, 300); // Wait for exit animation
            });
            
            if (window.playClickSound) window.playClickSound();
        }
        
        // Add event delegation for feature buttons
        document.addEventListener('click', function(event) {
            // Handle Review buttons
            if (event.target.classList.contains('review-btn') || 
                event.target.closest('.review-btn')) {
                event.preventDefault();
                showComingSoonToast('Add Review');
            }
            
            // Handle Update buttons
            if (event.target.classList.contains('update-btn') || 
                event.target.closest('.update-btn')) {
                event.preventDefault();
                showComingSoonToast('Update Info');
            }
        });
    }

    // Coming soon function
    setupComingSoonFeatures();
});