// Using global BackendWrapper from backend-wrapper.js (loaded via script tag)
const { fetchDoctorById } = window.BackendWrapper;

// ============================================
// Pagination State Variables (must be declared before functions)
// ============================================
let reviewsCurrentPage = 1;
const reviewsPerPage = 5;
let allApprovedReviews = [];
let currentDoctorName = '';

let modalCurrentPage = 1;
const modalReviewsPerPage = 5;

/**
 * Doctor Details Page Script
 * Fetches and displays a single doctor's full information
 * Works standalone with URL parameters: doctor-details.html?id=MHPID
 */

window.addEventListener("DOMContentLoaded", async () => {
    // Burger menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mainNav = document.querySelector('.main-nav');
    
    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener('click', () => {
            mainNav.classList.toggle('mobile-nav-open');
            mobileMenuBtn.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!mobileMenuBtn.contains(e.target) && !mainNav.contains(e.target)) {
                mainNav.classList.remove('mobile-nav-open');
                mobileMenuBtn.classList.remove('active');
            }
        });
        
        // Close menu when clicking a nav link
        const navLinks = mainNav.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('mobile-nav-open');
                mobileMenuBtn.classList.remove('active');
            });
        });
    }
    
    // Get doctor ID from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const doctorId = urlParams.get('id');

    const loadingContainer = document.getElementById('loading-container');
    const errorContainer = document.getElementById('error-container');
    const detailsContainer = document.getElementById('doctor-details-container');

    // Check if ID is provided
    if (!doctorId) {
        showError("No doctor ID provided");
        return;
    }

    try {
        // Fetch doctor data
        const data = await fetchDoctorById(doctorId);
        
        console.log('📋 Fetched doctor data:', data);
        console.log('📋 Reviews:', data?.reviews);
        console.log('📋 Review 0 is_self_promotion:', data?.reviews?.[0]?.is_self_promotion);

        if (data.error) {
            showError(data.error);
            return;
        }

        // Hide loading, show content
        loadingContainer.style.display = 'none';
        errorContainer.style.display = 'none';
        detailsContainer.style.display = 'block';

        // Populate doctor information
        populateDoctorInfo(data);

    } catch (error) {
        console.error("Error loading doctor details:", error);
        showError("Failed to load doctor details. Please try again.");
    }

    function showError(message) {
        loadingContainer.style.display = 'none';
        detailsContainer.style.display = 'none';
        errorContainer.style.display = 'flex';
        
        const errorMessage = errorContainer.querySelector('.error-message p');
        if (errorMessage) {
            errorMessage.textContent = message;
        }
    }

    function populateDoctorInfo(data) {
        // Data now comes in normalized format from backend-wrapper:
        // { name, mhpid, reviews: [...], full_name, mhp_code, profession, city, ... }
        // For Google Sheets, it also includes rawDoctor for backward compatibility
        
        const doctor = data.rawDoctor || null; // For Sheets backward compatibility
        const reviews = data.reviews || [];
        const isSheets = !!doctor; // Check if we have array data (Sheets)
        
        // Helper function to get value from either Sheets array or Supabase object
        const getValue = (sheetIndex, supabaseKey, defaultValue = null) => {
            if (isSheets) {
                return doctor[sheetIndex] || defaultValue;
            }
            // For Supabase, handle nested properties like city.name
            const keys = supabaseKey.split('.');
            let value = data;
            for (const key of keys) {
                value = value?.[key];
                if (value === undefined) break;
            }
            return value || defaultValue;
        };
        
        // Extract basic info
        const mhpid = getValue(2, 'mhp_code');
        let fullName = getValue(5, 'full_name');
        // Normalize full name to remove extra spaces
        if (fullName && typeof fullName === 'string') {
            fullName = fullName.replace(/\s+/g, ' ').trim();
        }
        const profession = getValue(10, 'profession');
        const expertCity = getValue(12, 'city.name');
        const contactPhone = getValue(17, 'contact_number');
        const contactEmail = getValue(18, 'contact_email');
        const contactWhatsapp = getValue(19, 'contact_whatsapp');
        const mode = getValue(20, 'mode');
        
        // Doctor array structure from backend.gs comments (if using rawDoctor):
        // [0]  = Title
        // [2]  = MHPID
        // [5]  = Name
        // [6]  = prefix
        // [7]  = firstName
        // [8]  = middleName
        // [9]  = lastName
        // [10] = profession
        // [11] = professionTags
        // [12] = expertCity
        // [13] = expertCityID
        // [14] = addressLine1
        // [15] = addressLine2
        // [16] = addressLine3
        // [17] = contactPhone
        // [18] = contactEmail
        // [19] = contactWhatsApp
        // [20] = consultationMode
        // [21] = onlineNotes
        // [22] = onlinePlatform
        // [23] = onlineWebsite
        // [24] = offlineBookingMethod
        // [25] = consultationCharges
        // [26] = chargesNotes
        // [27] = adhdDiagnosisType
        // [28] = diagnosisCharges
        // [29] = diagnosisNotes
        // [30] = prescribesStimulants
        // [31] = acceptPrevDiagnosis
        // [32] = adhdSpecialist
        // [33] = specialistTags

        // Build full name (reuse the fullName already declared above)
        let nameWithoutPrefix;
        if (doctor) {
            // Sheets format - use array indices
            const prefix = doctor[6] || '';
            const firstName = doctor[7] || '';
            const middleName = doctor[8] || '';
            const lastName = doctor[9] || '';
            // fullName already declared above, just reassign
            nameWithoutPrefix = `${firstName} ${middleName} ${lastName}`.replace(/\s+/g, ' ').trim();
        } else {
            // Supabase format - use normalized properties
            // fullName already declared above from data.name or data.full_name
            nameWithoutPrefix = fullName; // Supabase stores full name together
        }
        
        const initials = getInitials(nameWithoutPrefix);

        // Populate basic info
        document.getElementById('doctor-name').textContent = fullName;
        document.getElementById('doctor-initials').textContent = initials;
        
        // Simple profession text (not tags)
        document.getElementById('doctor-profession').textContent = profession || 'Mental Health Professional';

        // Consultation mode badge (on RHS) - show as separate pills
        if (mode) {
            try {
                // Parse mode - could be array, string, or comma-separated string
                let modeArray = [];
                if (Array.isArray(mode)) {
                    modeArray = mode;
                } else if (typeof mode === 'string') {
                    // Handle comma-separated string like "Online, Offline"
                    modeArray = mode.split(',').map(m => m.trim()).filter(m => m);
                } else {
                    modeArray = [mode];
                }
                
                const modePills = modeArray.map(m => {
                    const modeClass = m.toLowerCase() === 'online' ? 'mode-online' : 'mode-offline';
                    const bgColor = m.toLowerCase() === 'online' ? '#43a047' : '#1e88e5';
                    return `<span class="mode-pill ${modeClass}" style="background: ${bgColor} !important; color: white !important;">${m}</span>`;
                }).join('');
                
                document.getElementById('consultation-mode-badge').innerHTML = modePills;
            } catch (e) {
                console.error('Error rendering mode pills:', e);
                document.getElementById('consultation-mode-badge').textContent = mode || 'N/A';
            }
        } else {
            document.getElementById('consultation-mode-badge').textContent = 'N/A';
        }

        // Review summary
        const reviewSummary = document.getElementById('review-summary');
        reviewSummary.innerHTML = `
            <i class='bx bxs-star'></i>
            <span>${reviews.length} Review${reviews.length !== 1 ? 's' : ''}</span>
        `;

        // Meta Grid: Professional Information Tags
        // Note: Google Sheets only has profession_tags and specialist_tags
        // Supabase has all 5 tag types
        const professionTags = getValue(null, 'profession_tags');
        const approachTags = getValue(null, 'approach_tags');
        const modalityTags = getValue(null, 'modality_tags');
        const focusAreaTags = getValue(null, 'focus_area_tags');
        const targetGroupTags = getValue(null, 'target_group_tags');
        const specialistTags = getValue(null, 'specialist_tags'); // From Sheets column 33
        
        // Helper function to render meta block tags
        const renderMetaBlock = (tags, containerId, blockId) => {
            const container = document.getElementById(containerId);
            const block = document.getElementById(blockId);
            
            if (!container || !block) return;
            
            try {
                let tagsArray = [];
                if (tags) {
                    tagsArray = Array.isArray(tags) ? tags : (typeof tags === 'string' ? tags.replace(/[\[\]"]/g, '').split(',').map(t => t.trim()).filter(t => t) : []);
                }
                
                // Only show block if there are valid tags
                if (tagsArray.length > 0) {
                    container.innerHTML = tagsArray
                        .map(tag => `<span class="tag">${tag}</span>`)
                        .join('');
                    block.style.display = 'block';
                } else {
                    // Hide the entire block if no tags
                    block.style.display = 'none';
                }
            } catch (e) {
                console.error(`Error rendering ${blockId}:`, e);
                block.style.display = 'none';
            }
        };
        
        // Render profession tags - hide block if empty
        const professionContainer = document.getElementById('profession-tags');
        const roleBlock = document.getElementById('role-block');
        if (professionContainer && roleBlock) {
            try {
                let profTags = [];
                if (professionTags) {
                    profTags = Array.isArray(professionTags) ? professionTags : (typeof professionTags === 'string' ? professionTags.replace(/[\[\]"]/g, '').split(',').map(t => t.trim()).filter(t => t) : []);
                }
                
                // Only show if there are tags
                if (profTags.length > 0) {
                    professionContainer.innerHTML = profTags
                        .map(tag => `<span class="tag">${tag}</span>`)
                        .join('');
                    roleBlock.style.display = 'block';
                } else {
                    // Hide the entire block if no tags
                    roleBlock.style.display = 'none';
                }
            } catch (e) {
                console.error('Error rendering profession tags:', e);
                roleBlock.style.display = 'none';
            }
        }
        
        // Render other meta blocks (hide if empty)
        renderMetaBlock(approachTags, 'approach-tags', 'approach-block');
        renderMetaBlock(modalityTags, 'modality-tags', 'modality-block');
        renderMetaBlock(focusAreaTags, 'focus-area-tags', 'focus-block');
        renderMetaBlock(targetGroupTags, 'target-group-tags', 'target-block');

        // Contact information
        document.getElementById('doctor-phone').textContent = contactPhone || 'Not provided';
        
        const emailElement = document.getElementById('doctor-email');
        if (contactEmail) {
            emailElement.innerHTML = `<a href="mailto:${contactEmail}">${contactEmail}</a>`;
        } else {
            emailElement.textContent = 'Not provided';
        }

        const whatsappElement = document.getElementById('doctor-whatsapp');
        if (contactWhatsapp) {
            whatsappElement.innerHTML = `<a href="https://wa.me/${contactWhatsapp.replace(/\D/g, '')}" target="_blank">${contactWhatsapp}</a>`;
        } else {
            whatsappElement.textContent = 'Not provided';
        }

        const website = getValue(23, 'online_website_url');
        const websiteElement = document.getElementById('doctor-website');
        if (website) {
            websiteElement.href = website;
            websiteElement.textContent = website;
            websiteElement.style.display = 'inline';
        } else {
            websiteElement.textContent = 'Not provided';
            websiteElement.removeAttribute('href');
        }

        // City and state
        document.getElementById('doctor-city').textContent = expertCity || 'Not specified';
        const province = getValue(null, 'city.province');
        document.getElementById('doctor-state').textContent = province || '';

        // Address in 3 separate lines
        const address1 = getValue(14, 'address1');
        const address2 = getValue(15, 'address2');
        const address3 = getValue(16, 'address3');
        
        if (address1 && typeof address1 === 'string' && address1.trim()) {
            document.getElementById('address-line1').textContent = address1;
        }
        if (address2 && typeof address2 === 'string' && address2.trim()) {
            document.getElementById('address-line2').textContent = address2;
            document.getElementById('address-line2').style.display = 'block';
        }
        if (address3 && typeof address3 === 'string' && address3.trim()) {
            document.getElementById('address-line3').textContent = address3;
            document.getElementById('address-line3').style.display = 'block';
        }

        // Consultation details
        const consultationFee = getValue(25, 'consultation_charges');
        document.getElementById('consultation-fee').textContent = consultationFee ? `₹${consultationFee}` : 'Not specified';
        
        const chargesNotes = getValue(26, 'charges_notes');
        if (chargesNotes && typeof chargesNotes === 'string' && chargesNotes.trim()) {
            document.getElementById('charges-notes-section').style.display = 'block';
            document.getElementById('charges-notes').textContent = chargesNotes;
        }
        
        // Online platforms as pills
        const onlinePlatforms = getValue(22, 'online_platforms');
        if (onlinePlatforms) {
            try {
                // Parse platforms - could be array, string, or comma-separated string
                let platformsArray = [];
                if (Array.isArray(onlinePlatforms)) {
                    platformsArray = onlinePlatforms;
                } else if (typeof onlinePlatforms === 'string') {
                    // Handle comma-separated string or single value
                    platformsArray = onlinePlatforms.split(',').map(p => p.trim()).filter(p => p);
                } else {
                    platformsArray = [onlinePlatforms];
                }
                
                if (platformsArray.length > 0 && platformsArray[0]) {
                    // Get pill colors from CSS variables
                    const root = getComputedStyle(document.documentElement);
                    const colors = [
                        { bg: root.getPropertyValue('--pill-color-1-bg').trim() || '#e53935', text: root.getPropertyValue('--pill-color-1-text').trim() || 'white' },
                        { bg: root.getPropertyValue('--pill-color-2-bg').trim() || '#ffb300', text: root.getPropertyValue('--pill-color-2-text').trim() || '#1c1c28' },
                        { bg: root.getPropertyValue('--pill-color-3-bg').trim() || '#43a047', text: root.getPropertyValue('--pill-color-3-text').trim() || 'white' },
                        { bg: root.getPropertyValue('--pill-color-4-bg').trim() || '#1e88e5', text: root.getPropertyValue('--pill-color-4-text').trim() || 'white' },
                        { bg: root.getPropertyValue('--pill-color-5-bg').trim() || '#00bbd4', text: root.getPropertyValue('--pill-color-5-text').trim() || 'white' }
                    ];
                    
                    document.getElementById('online-platforms-section').style.display = 'block';
                    document.getElementById('online-platforms').innerHTML = platformsArray
                        .filter(p => p && p.trim())
                        .map((platform, index) => {
                            const color = colors[index % colors.length];
                            return `<span class="pill pill-platform" style="background: ${color.bg} !important; color: ${color.text} !important; border-color: ${color.bg} !important;">${platform}</span>`;
                        })
                        .join('');
                }
            } catch (e) {
                // Ignore parsing errors
            }
        }

        // Online notes
        const onlineNotes = getValue(21, 'online_notes');
        if (onlineNotes && typeof onlineNotes === 'string' && onlineNotes.trim()) {
            document.getElementById('online-notes-section').style.display = 'block';
            document.getElementById('online-notes').textContent = onlineNotes;
        }

        // Offline booking methods as pills
        const offlineBookingMethods = getValue(24, 'offline_booking_methods');
        if (offlineBookingMethods) {
            try {
                const methodsArray = Array.isArray(offlineBookingMethods) ? offlineBookingMethods : [offlineBookingMethods];
                
                if (methodsArray.length > 0 && methodsArray[0]) {
                    document.getElementById('offline-booking-section').style.display = 'block';
                    document.getElementById('offline-booking-methods').innerHTML = methodsArray
                        .filter(m => m && typeof m === 'string' && m.trim())
                        .map(method => `<span class="pill pill-booking">${method}</span>`)
                        .join('');
                }
            } catch (e) {
                if (typeof offlineBookingMethods === 'string' && offlineBookingMethods.trim()) {
                    document.getElementById('offline-booking-section').style.display = 'block';
                    document.getElementById('offline-booking-methods').innerHTML = `<span class="pill pill-booking">${offlineBookingMethods}</span>`;
                }
            }
        }

        // Offline notes (check if column exists in data)
        // Note: This might not exist in all datasets
        if (isSheets && doctor.length > 25 && doctor[25] && typeof doctor[25] === 'string' && doctor[25].trim() && !doctor[25].includes('₹')) {
            // Only show if it's not the consultation fee
            const offlineNotesElement = document.getElementById('offline-notes-section');
            if (offlineNotesElement) {
                offlineNotesElement.style.display = 'block';
                document.getElementById('offline-notes').textContent = doctor[25];
            }
        }

        // Diagnosis details
        const diagnosisFee = getValue(28, 'diagnosis_charges');
        document.getElementById('diagnosis-fee').textContent = diagnosisFee ? `₹${diagnosisFee}` : 'Not specified';
        
        const diagnosisNotes = getValue(29, 'diagnosis_notes');
        if (diagnosisNotes && typeof diagnosisNotes === 'string' && diagnosisNotes.trim()) {
            document.getElementById('diagnosis-notes').textContent = diagnosisNotes;
        } else {
            document.getElementById('diagnosis-notes').textContent = 'No additional notes';
        }

        // ADHD-Specific Information (clean text, no tick marks)
        
        // ADHD Specialist status
        let adhdSpecialistText = 'Information not available';
        const adhdSpecialist = getValue(32, 'adhd_specialist');
        if (adhdSpecialist) {
            const specialistValue = Array.isArray(adhdSpecialist) ? adhdSpecialist[0] : adhdSpecialist;
            if (specialistValue === 'Yes' || specialistValue === true) {
                adhdSpecialistText = 'Yes, ADHD Specialist';
            } else if (specialistValue === 'No' || specialistValue === false) {
                adhdSpecialistText = 'No';
            } else if (specialistValue === "Don't know" || specialistValue === "I don't know") {
                adhdSpecialistText = 'Unknown';
            }
        }
        document.getElementById('adhd-specialist-status').textContent = adhdSpecialistText;

        // ADHD Diagnosis type
        let diagnosisTypeText = 'Information not available';
        const adhdDiagnosisType = getValue(27, 'adhd_diagnosis_type');
        if (adhdDiagnosisType) {
            if (adhdDiagnosisType.includes('provisional')) {
                diagnosisTypeText = 'Yes, provisional diagnosis (written on prescription)';
            } else if (adhdDiagnosisType.includes('standardised tests')) {
                diagnosisTypeText = 'Yes, conducts standardised tests';
            } else if (adhdDiagnosisType.includes("don't know") || adhdDiagnosisType.includes("Don't know")) {
                diagnosisTypeText = 'Unknown';
            } else if (adhdDiagnosisType.includes("don't do") || adhdDiagnosisType.includes('No')) {
                diagnosisTypeText = 'No ADHD diagnosis offered';
            } else {
                diagnosisTypeText = adhdDiagnosisType;
            }
        }
        document.getElementById('adhd-diagnosis-type').textContent = diagnosisTypeText;

        // Prescribes stimulants
        let stimulantsText = 'Information not available';
        const prescribesStimulants = getValue(30, 'prescribes_stimulants');
        if (prescribesStimulants) {
            if (prescribesStimulants.includes("don't know") || prescribesStimulants.includes("Don't know")) {
                stimulantsText = 'Unknown';
            } else if (prescribesStimulants.includes('in-person')) {
                stimulantsText = 'Yes, in-person visits only';
            } else if (prescribesStimulants.includes('online')) {
                stimulantsText = 'Yes, online and in-person';
            } else if (prescribesStimulants.includes("don't prescribe") || prescribesStimulants.includes('No')) {
                stimulantsText = 'No stimulant medication';
            } else {
                stimulantsText = prescribesStimulants;
            }
        }
        document.getElementById('prescribes-stimulants').textContent = stimulantsText;

        // Accepts previous diagnosis
        let prevDiagText = 'Information not available';
        const acceptPrevDiagnosis = getValue(31, 'accept_prev_diagnosis');
        if (acceptPrevDiagnosis) {
            if (acceptPrevDiagnosis.includes("don't know") || acceptPrevDiagnosis.includes("Don't know")) {
                prevDiagText = 'Unknown';
            } else if (acceptPrevDiagnosis.includes('accept all')) {
                prevDiagText = 'Yes, accepts all previous diagnoses';
            } else if (acceptPrevDiagnosis.includes('standardised test')) {
                prevDiagText = 'Yes, standardised test reports only';
            } else if (acceptPrevDiagnosis.includes("don't accept") || acceptPrevDiagnosis.includes('No')) {
                prevDiagText = 'No, does not accept previous diagnosis';
            } else {
                prevDiagText = acceptPrevDiagnosis;
            }
        }
        document.getElementById('accept-prev-diagnosis').textContent = prevDiagText;

        // Populate reviews
        populateReviews(reviews, fullName);

        // Add event listeners for action buttons
        document.getElementById('more-info-btn').addEventListener('click', () => {
            // Scroll to reviews or expand details
            document.getElementById('reviews-container').scrollIntoView({ behavior: 'smooth' });
            if (window.playClickSound) window.playClickSound();
        });

        document.getElementById('add-review-btn').addEventListener('click', () => {
            // Show coming soon toast
            showToast('Add Review feature coming soon! We\'re working on it.', 'review');
            if (window.playClickSound) window.playClickSound();
        });

        document.getElementById('update-info-btn').addEventListener('click', () => {
            // Show coming soon toast
            showToast('Update Info feature coming soon! Check back later.', 'update');
            if (window.playClickSound) window.playClickSound();
        });

        // Update page title
        document.title = `${fullName} - ADHD Friendly Psychs`;
    }

    // ============================================
    // Reviews Rendering and Pagination
    // ============================================

    function populateReviews(reviews, doctorName) {
        // Store doctor name for use in modals
        currentDoctorName = doctorName;
        const reviewsContainer = document.getElementById('reviews-container');
        const reviewsCount = document.getElementById('reviews-count');
        const noReviews = document.getElementById('no-reviews');
        const paginationContainer = document.getElementById('reviews-pagination');

        reviewsCurrentPage = 1;

        // Filter only approved reviews
        const approvedReviews = reviews.filter(review => {
            // Handle both Sheets (array) and Supabase (object) formats
            const status = review.approved_status || review[15];
            return status === 'approved' || status === 'Approved' || 
                   status === true || 
                   status === 'TRUE' || 
                   status === 'true';
        });

        allApprovedReviews = approvedReviews;
        reviewsCount.textContent = `${approvedReviews.length} Review${approvedReviews.length !== 1 ? 's' : ''}`;

        if (approvedReviews.length === 0) {
            noReviews.style.display = 'flex';
            paginationContainer.style.display = 'none';
            return;
        }

        noReviews.style.display = 'none';

        // Show pagination if more than reviewsPerPage
        if (approvedReviews.length > reviewsPerPage) {
            paginationContainer.style.display = 'flex';
            setupReviewsPagination();
        } else {
            paginationContainer.style.display = 'none';
        }

        // Show View All Reviews button if there are more than 3 reviews
        const viewAllBtn = document.getElementById('view-all-reviews-btn');
        if (viewAllBtn) {
            if (approvedReviews.length > 3) {
                viewAllBtn.style.display = 'flex';
                viewAllBtn.onclick = () => {
                    showAllReviewsModal(allApprovedReviews, currentDoctorName);
                    if (window.playClickSound) window.playClickSound();
                };
            } else {
                viewAllBtn.style.display = 'none';
            }
        }

        renderReviewsPage(reviewsCurrentPage);
    }

    function showAllReviewsModal(reviews, doctorName) {
        modalCurrentPage = 1;
        
        const modal = document.createElement('div');
        modal.className = 'all-reviews-modal';
        modal.innerHTML = `
            <div class="all-reviews-modal-content">
                <div class="all-reviews-modal-header">
                    <h3>All Reviews for ${doctorName}</h3>
                    <button class="all-reviews-modal-close" aria-label="Close modal">&times;</button>
                </div>
                
                <!-- Top Pagination -->
                <div class="modal-pagination pagination-container">
                    <button class="pagination-btn modal-prev-btn" id="modal-top-prev" aria-label="Previous page">
                        <i class='bx bx-chevron-left'></i>
                        Previous
                    </button>
                    <div class="pagination-info">
                        <span class="page-indicator">Page <strong class="modal-current-page">1</strong> of <strong class="modal-total-pages">1</strong></span>
                    </div>
                    <button class="pagination-btn modal-next-btn" id="modal-top-next" aria-label="Next page">
                        Next
                        <i class='bx bx-chevron-right'></i>
                    </button>
                </div>
                
                <div class="all-reviews-modal-body">
                    <div class="modal-reviews-list"></div>
                </div>
                
                <!-- Bottom Pagination -->
                <div class="modal-pagination pagination-container">
                    <button class="pagination-btn modal-prev-btn" id="modal-bottom-prev" aria-label="Previous page">
                        <i class='bx bx-chevron-left'></i>
                        Previous
                    </button>
                    <div class="pagination-info">
                        <span class="page-indicator">Page <strong class="modal-current-page">1</strong> of <strong class="modal-total-pages">1</strong></span>
                    </div>
                    <button class="pagination-btn modal-next-btn" id="modal-bottom-next" aria-label="Next page">
                        Next
                        <i class='bx bx-chevron-right'></i>
                    </button>
                </div>
            </div>
            
            <!-- Scroll to Top Button -->
            <button class="scroll-to-top-modal" id="modal-scroll-top" aria-label="Scroll to top">
                <i class='bx bx-chevron-up'></i>
            </button>
        `;
        
        document.body.appendChild(modal);
        
        // Get modal body for scroll detection
        const modalBody = modal.querySelector('.all-reviews-modal-body');
        const scrollTopBtn = modal.querySelector('#modal-scroll-top');
        
        // Show/hide scroll to top button
        modalBody.addEventListener('scroll', () => {
            if (modalBody.scrollTop > 300) {
                scrollTopBtn.classList.add('show');
            } else {
                scrollTopBtn.classList.remove('show');
            }
        });
        
        // Scroll to top functionality
        scrollTopBtn.addEventListener('click', () => {
            modalBody.scrollTo({ top: 0, behavior: 'smooth' });
            if (window.playClickSound) window.playClickSound();
        });
        
        // Setup pagination
        setupModalPagination(modal, reviews, doctorName);
        renderModalPage(modal, reviews, modalCurrentPage, doctorName);
        
        // Close button
        const closeBtn = modal.querySelector('.all-reviews-modal-close');
        closeBtn.addEventListener('click', () => {
            document.body.removeChild(modal);
        });
        
        // Close on outside click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                document.body.removeChild(modal);
            }
        });
    }

    function setupModalPagination(modal, reviews, doctorName) {
        const prevButtons = modal.querySelectorAll('.modal-prev-btn');
        const nextButtons = modal.querySelectorAll('.modal-next-btn');
        
        prevButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                if (modalCurrentPage > 1) {
                    modalCurrentPage--;
                    renderModalPage(modal, reviews, modalCurrentPage, doctorName);
                    if (window.playClickSound) window.playClickSound();
                }
            });
        });
        
        nextButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const totalPages = Math.ceil(reviews.length / modalReviewsPerPage);
                if (modalCurrentPage < totalPages) {
                    modalCurrentPage++;
                    renderModalPage(modal, reviews, modalCurrentPage, doctorName);
                    if (window.playClickSound) window.playClickSound();
                }
            });
        });
    }

    function renderModalPage(modal, reviews, page, doctorName) {
        const startIndex = (page - 1) * modalReviewsPerPage;
        const endIndex = startIndex + modalReviewsPerPage;
        const pageReviews = reviews.slice(startIndex, endIndex);
        const modalBody = modal.querySelector('.all-reviews-modal-body');
        const reviewsList = modal.querySelector('.modal-reviews-list');
        
        reviewsList.innerHTML = pageReviews.map((review) => {
            const reviewerName = review.reviewer_name || review[6] || 'Anonymous';
            const reviewerInitials = getInitials(reviewerName);
            const reviewerCity = review.reviewer_city || review.reviewer_city_data?.name || review[7] || 'Not specified';
            const rating = review.rating || review[12] || 0;
            const reviewText = review.review_text || review[13] || 'No review text';
            const reviewDate = review.created_at || review[16];
            const formattedDate = reviewDate ? formatDate(reviewDate) : 'Date not available';
            const isSelfPromo = review.is_self_promotion || review[14] || false;
            
            return `
                <div class="modal-review-card">
                    <div class="review-header-info">
                        <div class="reviewer-avatar">
                            <span>${reviewerInitials}</span>
                        </div>
                        <div class="reviewer-info">
                            <h4>${reviewerInitials} says:</h4>
                            ${isSelfPromo ? '<span class="self-promo-badge">Self Promo</span>' : ''}
                        </div>
                        <div class="review-meta-right">
                            <div class="review-rating">
                                ${generateStars(rating)}
                            </div>
                            <p class="reviewer-location">${reviewerCity}</p>
                            <span class="review-date">${formattedDate}</span>
                        </div>
                    </div>
                    <div class="review-body">
                        <i class='bx bxs-quote-alt-left quote-icon'></i>
                        <p>${reviewText}</p>
                    </div>
                </div>
            `;
        }).join('');
        
        // Scroll to top of modal body
        modalBody.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Update pagination UI
        updateModalPaginationUI(modal, reviews.length);
    }

    function updateModalPaginationUI(modal, totalReviews) {
        const totalPages = Math.ceil(totalReviews / modalReviewsPerPage);
        const currentPageEls = modal.querySelectorAll('.modal-current-page');
        const totalPagesEls = modal.querySelectorAll('.modal-total-pages');
        const prevButtons = modal.querySelectorAll('.modal-prev-btn');
        const nextButtons = modal.querySelectorAll('.modal-next-btn');
        
        currentPageEls.forEach(el => el.textContent = modalCurrentPage);
        totalPagesEls.forEach(el => el.textContent = totalPages);
        
        prevButtons.forEach(btn => btn.disabled = modalCurrentPage === 1);
        nextButtons.forEach(btn => btn.disabled = modalCurrentPage === totalPages);
    }

    function renderReviewsPage(page) {
        const reviewsContainer = document.getElementById('reviews-container');
        const startIndex = (page - 1) * reviewsPerPage;
        const endIndex = startIndex + reviewsPerPage;
        const pageReviews = allApprovedReviews.slice(startIndex, endIndex);

        // Review array structure:
        // [6]  = Responder Name
        // [7]  = Responder City
        // [12] = Rating
        // [13] = Review text
        // [15] = Status (Approved/Pending/Rejected)
        // [16] = Timestamp Value

        reviewsContainer.innerHTML = pageReviews.map((review, index) => {
            const actualIndex = startIndex + index;
            // Handle both Sheets (array) and Supabase (object) review formats
            const responderName = review.reviewer_name || review[6] || 'Anonymous';
            const responderInitials = getInitials(responderName);
            const responderCity = review.reviewer_city || review.reviewer_city_data?.name || review[7] || 'Not specified';
            const rating = review.rating || review[12] || 0;
            const reviewText = review.review_text || review[13] || 'No review text';
            const reviewDate = review.created_at || review[16];
            const formattedDate = reviewDate ? formatDate(reviewDate) : 'Date not available';
            const isSelfPromo = review.is_self_promotion || review[14] || false;

            return `
                <div class="review-card" data-review-index="${actualIndex}" style="cursor: pointer;">
                    <div class="review-header-info">
                        <div class="reviewer-avatar">
                            <span>${responderInitials}</span>
                        </div>
                        <div class="reviewer-info">
                            <h4>${responderInitials} says:</h4>
                            ${isSelfPromo ? '<span class="self-promo-badge">Self Promo</span>' : ''}
                        </div>
                        <div class="review-meta-right">
                            <div class="review-rating">
                                ${generateStars(rating)}
                            </div>
                            <p class="reviewer-location">${responderCity}</p>
                            <span class="review-date">${formattedDate}</span>
                        </div>
                    </div>
                    <div class="review-body">
                        <i class='bx bxs-quote-alt-left quote-icon'></i>
                        <p>${reviewText}</p>
                    </div>
                </div>
            `;
        }).join('');

        // Add click handlers to show individual review modal
        const reviewCards = reviewsContainer.querySelectorAll('.review-card');
        reviewCards.forEach(card => {
            card.addEventListener('click', () => {
                const reviewIndex = card.getAttribute('data-review-index');
                const reviewData = allApprovedReviews[reviewIndex];
                showIndividualReviewModal(reviewData, currentDoctorName);
                if (window.playClickSound) window.playClickSound();
            });
        });

        // Scroll to reviews section on page change
        if (page > 1) {
            const reviewsSection = document.querySelector('.reviews-section');
            if (reviewsSection) {
                reviewsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }

        updateReviewsPaginationUI();
    }

    function setupReviewsPagination() {
        const prevBtn = document.getElementById('reviews-prev-page');
        const nextBtn = document.getElementById('reviews-next-page');

        // Remove existing listeners by cloning
        const newPrevBtn = prevBtn.cloneNode(true);
        const newNextBtn = nextBtn.cloneNode(true);
        prevBtn.parentNode.replaceChild(newPrevBtn, prevBtn);
        nextBtn.parentNode.replaceChild(newNextBtn, nextBtn);

        document.getElementById('reviews-prev-page').addEventListener('click', () => {
            if (reviewsCurrentPage > 1) {
                reviewsCurrentPage--;
                renderReviewsPage(reviewsCurrentPage);
                if (window.playClickSound) window.playClickSound();
            }
        });

        document.getElementById('reviews-next-page').addEventListener('click', () => {
            const totalPages = Math.ceil(allApprovedReviews.length / reviewsPerPage);
            if (reviewsCurrentPage < totalPages) {
                reviewsCurrentPage++;
                renderReviewsPage(reviewsCurrentPage);
                if (window.playClickSound) window.playClickSound();
            }
        });
    }

    function updateReviewsPaginationUI() {
        const totalPages = Math.ceil(allApprovedReviews.length / reviewsPerPage);
        const prevBtn = document.getElementById('reviews-prev-page');
        const nextBtn = document.getElementById('reviews-next-page');
        const currentPageEl = document.getElementById('reviews-current-page');
        const totalPagesEl = document.getElementById('reviews-total-pages');

        if (currentPageEl) currentPageEl.textContent = reviewsCurrentPage;
        if (totalPagesEl) totalPagesEl.textContent = totalPages;

        if (prevBtn) prevBtn.disabled = reviewsCurrentPage === 1;
        if (nextBtn) nextBtn.disabled = reviewsCurrentPage === totalPages;
    }

    function getInitials(name) {
        if (!name || typeof name !== "string") return "AN";
        
        // Remove special characters and extra spaces
        name = name.replace(/[^a-zA-Z\s]/g, '').trim();
        if (!name) return "AN";
        
        // Split by spaces
        const parts = name.split(" ").filter(n => n.length > 0);
        
        // Single word: take first 2 letters
        if (parts.length === 1) {
            const word = parts[0];
            return word.length >= 2 
                ? (word[0] + word[1]).toUpperCase() 
                : word[0].toUpperCase();
        }
        
        // Multiple words: take first letter of each word
        return parts.map(part => part[0].toUpperCase()).join('');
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

    function formatDate(dateValue) {
        try {
            // Handle different date formats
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
        const reviewerCity = reviewData[7] || reviewData.reviewer_city || 'N/A';
        const reviewDate = reviewData[16] || reviewData.created_at || '';
        
        // Create modal
        const modal = document.createElement('div');
        modal.className = 'reviews-modal';
        modal.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); display: flex; align-items: center; justify-content: center; z-index: 10000;';
        
        modal.innerHTML = `
            <div class="reviews-modal-content" style="background: white; border-radius: 15px; padding: 30px; max-width: 700px; width: 90%; max-height: 80vh; overflow-y: auto; position: relative;">
                <div class="reviews-modal-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 25px; border-bottom: 2px solid #eee; padding-bottom: 15px;">
                    <h3 style="margin: 0; color: var(--primary-color); font-size: 22px;">Review for ${doctorName}</h3>
                    <button class="reviews-modal-close" aria-label="Close review modal" style="background: none; border: none; font-size: 32px; cursor: pointer; color: #666; line-height: 1; padding: 0; width: 32px; height: 32px;">&times;</button>
                </div>
                <div class="reviews-modal-body">
                    <div class="modal-review" style="cursor: default; margin: 0;">
                        <div class="review-header" style="margin-bottom: 20px;">
                            <div class="reviewer-info" style="display: flex; align-items: center; gap: 15px; margin-bottom: 15px;">
                                <div class="reviewer-avatar" style="width: 50px; height: 50px; border-radius: 50%; background: var(--primary-color); color: white; display: flex; align-items: center; justify-content: center; font-size: 20px; font-weight: bold;">
                                    ${getInitials(reviewerName)}
                                </div>
                                <div>
                                    <div style="font-weight: bold; font-size: 18px; margin-bottom: 5px;">${getInitials(reviewerName)}</div>
                                    <div class="review-rating" style="font-size: 18px; color: #FFB800;">${generateStars(rating)}</div>
                                </div>
                            </div>
                            <div class="review-meta" style="display: flex; gap: 15px; color: #666; font-size: 14px;">
                                <span class="review-location"><i class='bx bx-map'></i> ${reviewerCity}</span>
                                <span class="review-date"><i class='bx bx-calendar'></i> ${formatDate(reviewDate)}</span>
                            </div>
                        </div>
                        <div class="review-text" style="font-size: 16px; line-height: 1.6; color: #333;">
                            <i class='bx bxs-quote-alt-left' style="font-size: 24px; color: var(--primary-color); margin-right: 10px; float: left;"></i>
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
    // Toast notification function
    function showToast(message, type = 'info') {
        // Remove any existing toasts
        const existingToast = document.querySelector('.toast-notification');
        if (existingToast) {
            existingToast.remove();
        }

        // Select icon based on type
        let icon = 'bx-info-circle';
        if (type === 'success') icon = 'bx-check-circle';
        if (type === 'warning') icon = 'bx-error-circle';
        if (type === 'review') icon = 'bx-message-square-add';
        if (type === 'update') icon = 'bx-edit';

        // Create toast element
        const toast = document.createElement('div');
        toast.className = 'toast-notification';
        toast.innerHTML = `
            <i class='bx ${icon}'></i>
            <span>${message}</span>
        `;

        // Add to page
        document.body.appendChild(toast);

        // Trigger animation
        setTimeout(() => toast.classList.add('show'), 10);

        // Remove after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
});
