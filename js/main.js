// Using global BackendWrapper from backend-wrapper.js (loaded via script tag)
const { fetchDropdownData, fetchDoctorsData } = window.BackendWrapper;


window.addEventListener("DOMContentLoaded", async () => {

    const cityDropdown = document.getElementById("city-select");
    const professionDropdown = document.getElementById("profession-select");
    const modeDropdown = document.getElementById("mode-select");
    const searchButton = document.getElementById("search-btn");
    const resultsContainer = document.getElementById("results-container");
    const warningText = document.getElementById("filter-warning");

    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const mainNav = document.querySelector(".main-nav");
    
    console.log('Burger menu setup:', { 
        mobileMenuBtn: !!mobileMenuBtn, 
        mainNav: !!mainNav,
        btnId: mobileMenuBtn?.id,
        navClass: mainNav?.className 
    });
    
    // Mobile menu toggle
    if (mobileMenuBtn && mainNav) {
        let isMenuOpen = false;
        
        mobileMenuBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            console.log('Burger clicked! isMenuOpen:', isMenuOpen);
            
            isMenuOpen = !isMenuOpen;
            
            if (isMenuOpen) {
                mainNav.classList.add('mobile-nav-open');
                mobileMenuBtn.classList.add('active');
            } else {
                mainNav.classList.remove('mobile-nav-open');
                mobileMenuBtn.classList.remove('active');
            }
            
            console.log('After toggle - isMenuOpen:', isMenuOpen, 'classes:', mainNav.className);
        });
        
        // Close menu when clicking outside (with delay to avoid race condition)
        document.addEventListener('click', (e) => {
            if (isMenuOpen && !mobileMenuBtn.contains(e.target) && !mainNav.contains(e.target)) {
                console.log('Clicked outside - closing menu');
                isMenuOpen = false;
                mainNav.classList.remove('mobile-nav-open');
                mobileMenuBtn.classList.remove('active');
            }
        });
        
        // Close menu when clicking a nav link
        const navLinks = mainNav.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                console.log('Nav link clicked - closing menu');
                isMenuOpen = false;
                mainNav.classList.remove('mobile-nav-open');
                mobileMenuBtn.classList.remove('active');
            });
        });
    }

    // Populate dropdowns on page load (only if dropdown elements exist)
    const dropdownData = await fetchDropdownData();
    if (cityDropdown || professionDropdown || modeDropdown) {
        populateDropdowns(dropdownData);
    } else {
        console.log('No filter dropdowns on this page; skipping populateDropdowns');
    }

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
    
    // Handle search button click (only if search UI exists)
    if (searchButton) {
        searchButton.addEventListener("click", async () => {
            const filters = {
                city: cityDropdown?.value,
                profession: professionDropdown?.value,
                mode: modeDropdown?.value,
            };

            if (!filters.city || !filters.profession || !filters.mode) {
                if (warningText) {
                    warningText.textContent = "Please select all filters.";
                    warningText.classList.remove("hidden");
                    setTimeout(() => {
                        warningText.classList.add("hidden");
                    }, 5000);
                }
                return;
            }

            if (filters.city === "Any" && filters.profession === "Any" && filters.mode === "Any") {
                if (warningText) {
                    warningText.textContent = "Please select at least one filter.";
                    warningText.classList.remove("hidden");
                    setTimeout(() => {
                        warningText.classList.add("hidden");
                    }, 5000);
                }
                return;
            }

            // Hide warning if filters are valid
            if (warningText) warningText.classList.add("hidden");

            // Show Loading spinner
            if (resultsContainer) {
                resultsContainer.innerHTML = `
                    <div class="loading-spinner active" id="search-spinner" aria-live="polite" aria-label="Loading search results..."></div>
                `;
            }

            // Launch confetti animation
            if (window.launchConfetti) {
                window.launchConfetti();
            }

            // Fetch filtered doctors
            const doctorsWithReviews = await fetchDoctorsData(filters);
            displayDoctors(doctorsWithReviews);
        });
    }

    // Populate dropdowns
    function populateDropdowns(data) {
        populateDropdown(cityDropdown, data.cities);
        populateDropdown(professionDropdown, data.professions);
        populateDropdown(modeDropdown, data.modes);
    }

    function populateDropdown(dropdown, items) {
        if (!dropdown) return;
        items.forEach(item => {
            const option = document.createElement("option");
            option.value = item;
            option.textContent = item;
            dropdown.appendChild(option);
        });
    }
    

    // Pagination state for main search results
    let currentPage = 1;
    const itemsPerPage = 12;
    let allDoctors = [];

    // Display doctors with pagination
    async function displayDoctors(doctorsWithReviews) {
        allDoctors = doctorsWithReviews;
        currentPage = 1;
        
        const paginationContainer = document.getElementById('main-pagination');
        
        if (doctorsWithReviews.length === 0) {
            resultsContainer.innerHTML = `
                <div class="empty-state">
                    <img src="assets/icons/no-results.png" alt="No Results" aria-hidden="true" />
                    <h3>No Results Found</h3>
                    <p>Try adjusting your filters or search criteria.</p>
                </div>
            `;
            if (paginationContainer) {
                paginationContainer.style.display = 'none';
            }
            return;
        }

        //Update results count
        const resultsCount = document.getElementById("results-count");
        if (resultsCount) {
            resultsCount.textContent = `${doctorsWithReviews.length} Expert${doctorsWithReviews.length > 1 ? "s" : ""} found`;
        }

        // Show pagination if more than itemsPerPage results
        if (paginationContainer) {
            if (doctorsWithReviews.length > itemsPerPage) {
                paginationContainer.style.display = 'flex';
                setupMainPagination();
            } else {
                paginationContainer.style.display = 'none';
            }
        }

        renderDoctorPage(currentPage);
    }

    function renderDoctorPage(page) {
        resultsContainer.innerHTML = ""; // Clear previous results
        
        const startIndex = (page - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const pageItems = allDoctors.slice(startIndex, endIndex);

        pageItems.forEach((doctorData) => {
            const doctorCard = createDoctorCard(doctorData);
            resultsContainer.appendChild(doctorCard);
        });

        // Scroll to results section
        const searchSection = document.getElementById('search-section');
        if (searchSection && page > 1) {
            searchSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        updateMainPaginationUI();
    }

    function setupMainPagination() {
        const prevBtn = document.getElementById('main-prev-page');
        const nextBtn = document.getElementById('main-next-page');

        // Remove existing listeners by cloning
        const newPrevBtn = prevBtn.cloneNode(true);
        const newNextBtn = nextBtn.cloneNode(true);
        prevBtn.parentNode.replaceChild(newPrevBtn, prevBtn);
        nextBtn.parentNode.replaceChild(newNextBtn, nextBtn);

        document.getElementById('main-prev-page').addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                renderDoctorPage(currentPage);
                if (window.playClickSound) window.playClickSound();
            }
        });

        document.getElementById('main-next-page').addEventListener('click', () => {
            const totalPages = Math.ceil(allDoctors.length / itemsPerPage);
            if (currentPage < totalPages) {
                currentPage++;
                renderDoctorPage(currentPage);
                if (window.playClickSound) window.playClickSound();
            }
        });
    }

    function updateMainPaginationUI() {
        const totalPages = Math.ceil(allDoctors.length / itemsPerPage);
        const prevBtn = document.getElementById('main-prev-page');
        const nextBtn = document.getElementById('main-next-page');
        const currentPageEl = document.getElementById('main-current-page');
        const totalPagesEl = document.getElementById('main-total-pages');

        currentPageEl.textContent = currentPage;
        totalPagesEl.textContent = totalPages;

        prevBtn.disabled = currentPage === 1;
        nextBtn.disabled = currentPage === totalPages;
    }

    // Get initials from a name
    function getInitials(name) {
        if (!name || typeof name !== "string") return "A";
        // Remove numbers and trim whitespace
        name = name.replace(/[^a-zA-Z\s]/g, '').trim();
        if (!name) return "Anon";
        const parts = name.split(" ").filter(n => n.length > 0);
        if (parts.length === 1) return parts[0][0].toUpperCase();
        if (parts.length === 2) return (parts[0][0] + parts[1][0]).toUpperCase();
        // First, middle, and last initial
        return (parts[0][0] + parts[1][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    // Truncate text to a maximum length
    function truncateText(text, maxLen) {
        if (!text) return "";
        return text.length > maxLen ? text.slice(0, maxLen) + "..." : text;
    }
    
    // Create doctor card
    function createDoctorCard(doctorData) {
        // Data comes normalized from backend-wrapper
        // Supabase: { full_name, mhp_code, profession, city: {name}, reviews: [...] }
        // Sheets (normalized): Same structure + rawDoctor for backward compatibility
        
        const card = document.createElement("div");
        card.classList.add("result-card");
        
        const doctor = doctorData.rawDoctor; // For Sheets backward compatibility
        const reviews = doctorData.reviews || [];
        const mhpCode = doctorData.mhp_code || doctorData.mhpid;
        const fullName = doctorData.full_name || doctorData.name;
        const profession = doctorData.profession;
        const cityName = doctorData.city?.name || doctorData.city;
        const contactPhone = doctorData.contact_number || (doctor ? doctor[17] : null);
        const mode = doctorData.mode;
        
        // For Sheets, use array indices for name parts, otherwise use full_name
        let displayName;
        if (doctor) {
            displayName = `${doctor[6] || ''} ${doctor[7] || ''} ${doctor[8] || ''} ${doctor[9] || ''}`.trim();
        } else {
            displayName = fullName;
        }
        
        // Add data attributes to access the individual card details later
        card.setAttribute("data-mhp-id", mhpCode);
        card.setAttribute("data-doctor", JSON.stringify(doctorData));
        
        card.innerHTML = `
            <div class="doctor-details">
                <div class="details-container">
                    <h4 class="doctor-name-link" style="cursor: pointer; color: var(--primary-color);" data-mhp-code="${mhpCode}">${displayName}</h4>
                    <p class="review-count" aria-label="Number of reviews"><b>${reviews.length} Review${reviews.length !== 1 ? "s" : ""}</b></p>
                    <p>Profession: ${profession}</p>
                    <p>City: ${cityName}</p>
                    <p class="contact"> <b>Contact:</b> ${contactPhone || 'N/A'}</p>
                </div>
                <div class="actions-container">
                    <div class="mode-pills" style="display: flex; gap: 8px; margin-bottom: 12px; flex-wrap: wrap; ${(() => {
                        let modeArray = [];
                        if (Array.isArray(mode)) {
                            modeArray = mode;
                        } else if (typeof mode === "string") {
                            try {
                                const parsed = JSON.parse(mode);
                                modeArray = Array.isArray(parsed) ? parsed : [mode];
                            } catch {
                                modeArray = [mode];
                            }
                        }
                        return modeArray.length === 1 ? 'justify-content: flex-end;' : '';
                    })()}">
                        ${(() => {
                            let modeArray = [];
                            if (Array.isArray(mode)) {
                                modeArray = mode;
                            } else if (typeof mode === "string") {
                                try {
                                    const parsed = JSON.parse(mode);
                                    modeArray = Array.isArray(parsed) ? parsed : [mode];
                                } catch {
                                    modeArray = [mode];
                                }
                            }
                            
                            return modeArray.map(m => {
                                const isOnline = m.toLowerCase().includes('online');
                                const bgColor = isOnline ? '#43a047' : '#1e88e5';
                                const label = isOnline ? 'Online' : 'Offline';
                                return `<span style="background: ${bgColor}; color: white; padding: 8px 16px; border-radius: 20px; font-size: 14px; font-weight: 600; flex: 1; text-align: center;">${label}</span>`;
                            }).join('');
                        })()}
                    </div>
                    <div class="button-container" style="display: flex; gap: 8px; flex-wrap: wrap;">
                        <button class="more-info-btn" data-mhp-code="${mhpCode}" style="background: #7c3aed; color: white; border: none; padding: 10px 20px; border-radius: 8px; font-weight: 600; cursor: pointer; flex: 1; min-width: 120px;">More Info</button>
                        <button class="review-btn" style="background: transparent; color: #7c3aed; border: 2px solid #7c3aed; padding: 10px 20px; border-radius: 8px; font-weight: 600; cursor: pointer; flex: 1; min-width: 120px;">Add Review</button>
                        <button class="update-btn" style="background: transparent; color: #666; border: 1px solid #ccc; padding: 10px 20px; border-radius: 8px; font-weight: 500; cursor: pointer; flex: 1; min-width: 120px;">Update Info</button>
                    </div>
                </div>
            </div>
            <div class="reviews-wrapper">    
                <div class="reviews-container">
                    ${reviews.slice(0, 2).map((review, index) => {
                        // Handle both Sheets (array) and Supabase (object) review formats
                        const reviewerName = review[6] || review.reviewer_name || 'Anonymous';
                        const reviewText = review[13] || review.review_text || 'No review text';
                        const rating = review[12] || review.rating || 0;
                        const reviewerCity = review[7] || review.reviewer_city || 'N/A';
                        const truncatedText = truncateText(reviewText, 120);
                        
                        return `<div class="review" data-review-index="${index}" style="cursor: pointer;" aria-label="Review by ${reviewerName}">
                            <div class="review-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                                <span style="font-weight: bold; font-size: 16px;">${getInitials(reviewerName)}</span>
                                <span class="review-rating" style="font-size: 16px; color: #FFB800;">${generateStars(rating)}</span>
                            </div>
                            <div class="review-text">
                                <span class="review-quote-icon"><i class='bx bxs-quote-alt-left' aria-hidden="true"></i></span>
                                ${truncatedText}
                            </div>
                        </div>`;
                    }).join("")}
                </div>
                ${reviews.length > 0 ? `<button class="show-all-reviews" aria-label="Show all ${reviews.length} reviews">Show All ${reviews.length} Reviews</button>` : ""}
            </div>
        `;
        
        // Get the doctor's full name for the modal
        const doctorName = displayName;

        // Get elements for modal interactions
        const reviewElements = card.querySelectorAll(".review");
        const reviewsContainer = card.querySelector(".reviews-container");
        const scrollIndicator = card.querySelector(".scroll-indicator");
        const showAllReviewsBtn = card.querySelector(".show-all-reviews");
        const moreInfoBtn = card.querySelector(".more-info-btn");
        const doctorNameLink = card.querySelector(".doctor-name-link");
        
        // Setup navigation to doctor details page
        if (moreInfoBtn) {
            moreInfoBtn.addEventListener('click', () => {
                const mhpCode = moreInfoBtn.getAttribute('data-mhp-code');
                if (mhpCode) {
                    window.location.href = `doctor-details.html?id=${mhpCode}`;
                }
            });
        }
        
        if (doctorNameLink) {
            doctorNameLink.addEventListener('click', () => {
                const mhpCode = doctorNameLink.getAttribute('data-mhp-code');
                if (mhpCode) {
                    window.location.href = `doctor-details.html?id=${mhpCode}`;
                }
            });
        }
        
        // Setup review interactions
        setupReviewInteractions(reviewElements, reviews, doctorName);
        setupShowAllReviews(showAllReviewsBtn, reviews, doctorName);
        setupScrollIndicator(reviewsContainer, scrollIndicator);

        return card;

        // Function to setup review interactions
        function setupReviewInteractions(reviewElements, allReviews, doctorName) {
            reviewElements.forEach((review) => {
                const reviewIndex = review.getAttribute('data-review-index');
                const reviewData = allReviews[reviewIndex];
                
                review.addEventListener('click', () => {
                    showIndividualReviewModal(reviewData, doctorName);
                    if (window.playClickSound) window.playClickSound();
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
                            <h3>${doctorName}: All ${reviews.length} Review${reviews.length !== 1 ? 's' : ''}</h3>
                            <button class="reviews-modal-close" aria-label="Close reviews modal">&times;</button>
                        </div>
                        <div class="reviews-modal-body">
                            ${reviews.map((review, idx) => {
                                // Handle both Sheets (array) and Supabase (object) review formats
                                const reviewerName = review[6] || review.reviewer_name || 'Anonymous';
                                const reviewText = review[13] || review.review_text || 'No review text';
                                const rating = review[12] || review.rating || 0;
                                
                                return `<div class="modal-review" data-review-idx="${idx}" style="cursor: pointer; padding: 20px; border-bottom: 1px solid #eee;">
                                    <div class="review-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                                        <span style="font-weight: bold; font-size: 18px;">${getInitials(reviewerName)}</span>
                                        <span class="review-rating" style="font-size: 18px; color: #FFB800;">${generateStars(rating)}</span>
                                    </div>
                                    <div class="review-text" style="font-size: 15px; line-height: 1.6; color: #333;">
                                        <span class="review-quote-icon"><i class='bx bxs-quote-alt-left' aria-hidden="true"></i></span>
                                        ${reviewText}
                                    </div>
                                </div>`;
                            }).join('')}
                        </div>
                    </div>
                `;
                
                // Add to document
                document.body.appendChild(reviewsModal);
                
                // Add click handlers to individual reviews in modal
                const modalReviews = reviewsModal.querySelectorAll('.modal-review');
                modalReviews.forEach(modalReview => {
                    modalReview.addEventListener('click', () => {
                        const idx = modalReview.getAttribute('data-review-idx');
                        const reviewData = reviews[idx];
                        // Close current modal
                        document.body.removeChild(reviewsModal);
                        // Show individual review
                        showIndividualReviewModal(reviewData, doctorName);
                    });
                });
                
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

    function getInitials(name) {
        if (!name || typeof name !== "string") return "A";
        name = name.replace(/[^a-zA-Z\s]/g, '').trim();
        if (!name) return "A";
        const parts = name.split(" ").filter(n => n.length > 0);
        if (parts.length === 1) return parts[0][0].toUpperCase();
        if (parts.length === 2) return (parts[0][0] + parts[1][0]).toUpperCase();
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    
    function generateStars(rating) {
        const stars = [];
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;

        for (let i = 0; i < 5; i++) {
            if (i < fullStars) {
                stars.push('<i class="bx bxs-star"></i>');
            } else if (i === fullStars && hasHalfStar) {
                stars.push('<i class="bx bxs-star-half"></i>');
            } else {
                stars.push('<i class="bx bx-star"></i>');
            }
        }

        return stars.join('');
    }
    
    function formatReviewDate(dateValue) {
        if (!dateValue) return 'Recent';
        try {
            let date;
            if (typeof dateValue === 'string') {
                date = new Date(dateValue);
            } else if (typeof dateValue === 'number') {
                // Google Sheets serial date
                date = new Date((dateValue - 25569) * 86400 * 1000);
            } else {
                date = dateValue;
            }

            if (isNaN(date.getTime())) {
                return 'Recent';
            }

            const options = { year: 'numeric', month: 'short', day: 'numeric' };
            return date.toLocaleDateString('en-US', options);
        } catch (e) {
            return 'Recent';
        }
    }
    
    function showIndividualReviewModal(reviewData, doctorName) {
        // Handle both Sheets (array) and Supabase (object) review formats
        const reviewerName = reviewData[6] || reviewData.reviewer_name || 'Anonymous';
        const reviewText = reviewData[13] || reviewData.review_text || 'No review text';
        const rating = reviewData[12] || reviewData.rating || 0;
        
        // Create modal
        const modal = document.createElement('div');
        modal.className = 'reviews-modal';
        
        modal.innerHTML = `
            <div class="reviews-modal-content" style="max-width: 700px;">
                <div class="reviews-modal-header">
                    <h3>Review for ${doctorName}</h3>
                    <button class="reviews-modal-close" aria-label="Close review modal">&times;</button>
                </div>
                <div class="reviews-modal-body">
                    <div class="modal-review" style="cursor: default; margin: 0; padding: 20px;">
                        <div class="review-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                            <div style="font-weight: bold; font-size: 20px;">${getInitials(reviewerName)}</div>
                            <div class="review-rating" style="font-size: 22px; color: #FFB800;">${generateStars(rating)}</div>
                        </div>
                        <div class="review-text" style="font-size: 16px; line-height: 1.6; color: #333;">
                            <i class='bx bxs-quote-alt-left' style="font-size: 24px; color: var(--primary-color); margin-right: 10px;"></i>
                            <p style="margin: 10px 0; white-space: pre-wrap;">${reviewText}</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Add to document
        document.body.appendChild(modal);
        
        // Handle close button
        const closeBtn = modal.querySelector('.reviews-modal-close');
        closeBtn.addEventListener('click', () => {
            document.body.removeChild(modal);
        });
        
        // Close on outside click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                document.body.removeChild(modal);
            }
        });
        
        if (window.playClickSound) window.playClickSound();
    }

    // Coming soon function
    setupComingSoonFeatures();
});