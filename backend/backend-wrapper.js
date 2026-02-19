// Backend Wrapper - Supports both Supabase and Google Sheets

// Backend Configuration
const BACKEND_CONFIG = {
    // Set to 'supabase' or 'sheets'
    provider: 'supabase', // Change this to switch backends
    
    // Google Sheets Config
    sheets: {
        url: "https://script.google.com/macros/s/AKfycbzEgq6t3krGFEisHcVQIyUdGPKHTlfQ6gdP3XD0gSF_rwCCR8aGpWyJIUZcfpsddOTn_g/exec"
    },
    
    // Supabase Config (loaded from supabase-browser.js)
    supabase: null // Will be set dynamically from window.supabaseAPI
};

// Initialize Supabase API if available
if (typeof window !== 'undefined' && window.supabaseAPI) {
    BACKEND_CONFIG.supabase = window.supabaseAPI;
    console.log('✓ Supabase API loaded from window.supabaseAPI');
}

/**
 * Fetch dropdown data for cities, professions, and modes
 */
async function fetchDropdownData() {
    if (BACKEND_CONFIG.provider === 'supabase' && BACKEND_CONFIG.supabase) {
        return await fetchDropdownDataSupabase();
    } else {
        return await fetchDropdownDataSheets();
    }
}

/**
 * Fetch filtered doctors and their reviews
 */
async function fetchDoctorsData(filters) {
    if (BACKEND_CONFIG.provider === 'supabase' && BACKEND_CONFIG.supabase) {
        return await fetchDoctorsDataSupabase(filters);
    } else {
        return await fetchDoctorsDataSheets(filters);
    }
}

/**
 * Fetch single doctor by ID
 */
async function fetchDoctorById(mhpid) {
    if (BACKEND_CONFIG.provider === 'supabase' && BACKEND_CONFIG.supabase) {
        return await fetchDoctorByIdSupabase(mhpid);
    } else {
        return await fetchDoctorByIdSheets(mhpid);
    }
}

// ==================== SUPABASE IMPLEMENTATIONS ====================

async function fetchDropdownDataSupabase() {
    try {
        console.log('🔵 [Supabase] Fetching dropdown data...');
        const result = await BACKEND_CONFIG.supabase.fetchDropdownData();
        console.log('✅ [Supabase] Dropdown data:', result);
        return result;
    } catch (error) {
        console.error("❌ [Supabase] Error fetching dropdown data:", error);
        return { cities: [], professions: [], modes: [] };
    }
}

async function fetchDoctorsDataSupabase(filters) {
    try {
        console.log('🔵 [Supabase] Fetching doctors with filters:', filters);
        const professionals = await BACKEND_CONFIG.supabase.fetchFilteredProfessionals(filters);
        console.log('✅ [Supabase] Doctors data:', professionals);
        
        // Fetch reviews for each professional
        const professionalsWithReviews = await Promise.all(
            professionals.map(async (prof) => {
                try {
                    // Use the supabase client from the exported API
                    const client = BACKEND_CONFIG.supabase.supabaseClient || window.supabaseClient;
                    const { data: reviews } = await client
                        .from('reviews')
                        .select('*')
                        .eq('professional_id', prof.id)
                        .eq('approved_status', 'approved')
                        .order('created_at', { ascending: false });
                    
                    return {
                        ...prof,
                        reviews: reviews || []
                    };
                } catch (err) {
                    console.error(`Error fetching reviews for ${prof.mhp_code}:`, err);
                    return {
                        ...prof,
                        reviews: []
                    };
                }
            })
        );
        
        return professionalsWithReviews;
    } catch (error) {
        console.error("❌ [Supabase] Error fetching doctors data:", error);
        return [];
    }
}

async function fetchDoctorByIdSupabase(mhpid) {
    try {
        console.log('🔵 [Supabase] Fetching doctor by ID:', mhpid);
        const result = await BACKEND_CONFIG.supabase.fetchProfessionalById(mhpid);
        console.log('✅ [Supabase] Doctor data:', result);
        // Normalize: flatten structure to match expected format
        if (result && result.professional) {
            return {
                name: result.professional.full_name,
                mhpid: result.professional.mhp_code,
                reviews: result.reviews || [],
                ...result.professional
            };
        }
        return null;
    } catch (error) {
        console.error("❌ [Supabase] Error fetching doctor by ID:", error);
        return null;
    }
}

// ==================== GOOGLE SHEETS IMPLEMENTATIONS ====================

async function fetchDropdownDataSheets() {
    try {
        console.log('🟢 [Sheets] Fetching dropdown data...');
        const response = await fetch(`${BACKEND_CONFIG.sheets.url}?action=fetchDropdownData`);
        const data = await response.json();
        console.log('✅ [Sheets] Dropdown data:', data);
        return data; // Returns { cities, professions, modes }
    } catch (error) {
        console.error("❌ [Sheets] Error fetching dropdown data:", error);
        return { cities: [], professions: [], modes: [] };
    }
}

async function fetchDoctorsDataSheets(filters) {
    try {
        console.log('🟢 [Sheets] Fetching doctors with filters:', filters);
        const queryParams = new URLSearchParams({
            action: "fetchFilteredData",
            city: filters.city || "Any",
            profession: filters.profession || "Any",
            mode: filters.mode || "Any",
        });
        const response = await fetch(`${BACKEND_CONFIG.sheets.url}?${queryParams}`);
        const data = await response.json();
        console.log('✅ [Sheets] Doctors data:', data);
        
        // Normalize: Transform Google Sheets format to Supabase-like format
        // Sheets returns: [{ doctor: [array], reviews: [[array]] }]
        // Transform to: [{ full_name, mhp_code, profession, city, mode, reviews: [...] }]
        return data.map(item => {
            const doctor = item.doctor;
            // Construct full name from: [6]=prefix, [7]=firstName, [8]=middleName, [9]=lastName
            const prefix = doctor[6] || '';
            const firstName = doctor[7] || '';
            const middleName = doctor[8] || '';
            const lastName = doctor[9] || '';
            const fullName = [prefix, firstName, middleName, lastName].filter(n => n).join(' ');
            
            return {
                mhp_code: doctor[2],           // MHPID
                full_name: fullName,           // Full name constructed from prefix + first + middle + last
                profession: doctor[10],         // Profession
                city: { name: doctor[12] },    // expertCity (wrapped to match Supabase)
                mode: doctor[20],              // consultationMode
                contact_number: doctor[17],     // Contact Phone
                contact_email: doctor[18],      // Contact Email
                address_line1: doctor[14],      // Address Line 1
                address_line2: doctor[15],      // Address Line 2
                address_line3: doctor[16],      // Address Line 3
                profession_tags: doctor[11],    // professionTags
                specialist_tags: doctor[33],    // specialistTags (used as approach_tags)
                // Google Sheets doesn't have separate columns for these, leave null
                approach_tags: null,
                modality_tags: null,
                focus_area_tags: null,
                target_group_tags: null,
                reviews: item.reviews || [],    // Reviews array
                rawDoctor: doctor              // Keep raw data for backward compatibility
            };
        });
    } catch (error) {
        console.error("❌ [Sheets] Error fetching filtered data:", error);
        return [];
    }
}

async function fetchDoctorByIdSheets(mhpid) {
    try {
        console.log('🟢 [Sheets] Fetching doctor by ID:', mhpid);
        const queryParams = new URLSearchParams({
            action: "fetchDoctorById",
            id: mhpid  // Backend expects 'id' not 'mhpid'
        });
        const response = await fetch(`${BACKEND_CONFIG.sheets.url}?${queryParams}`);
        const data = await response.json();
        console.log('✅ [Sheets] Doctor data:', data);
        // Normalize: flatten structure to match expected format
        if (data && data.doctor) {
            // Construct full name from: [6]=prefix, [7]=firstName, [8]=middleName, [9]=lastName
            const prefix = data.doctor[6] || '';
            const firstName = data.doctor[7] || '';
            const middleName = data.doctor[8] || '';
            const lastName = data.doctor[9] || '';
            const fullName = [prefix, firstName, middleName, lastName].filter(n => n).join(' ');
            
            return {
                name: fullName,
                mhpid: data.doctor[2], // MHPID column
                reviews: data.reviews || [],
                // Add all tag fields to match Supabase structure
                profession_tags: data.doctor[11],    // professionTags
                specialist_tags: data.doctor[33],    // specialistTags
                // Google Sheets doesn't have these separate columns
                approach_tags: null,
                modality_tags: null,
                focus_area_tags: null,
                target_group_tags: null,
                rawDoctor: data.doctor
            };
        }
        return null;
    } catch (error) {
        console.error("❌ [Sheets] Error fetching doctor by ID:", error);
        return null;
    }
}

// Switch backend provider dynamically
function switchBackend(provider) {
    if (provider === 'supabase' || provider === 'sheets') {
        BACKEND_CONFIG.provider = provider;
        console.log(`✓ Backend switched to: ${provider}`);
        return true;
    }
    console.error(`Invalid provider: ${provider}. Use 'supabase' or 'sheets'.`);
    return false;
}

// Get current backend provider
function getCurrentBackend() {
    return BACKEND_CONFIG.provider;
}

// Export to window for browser usage
if (typeof window !== 'undefined') {
    window.BackendWrapper = {
        fetchDropdownData,
        fetchDoctorsData,
        fetchDoctorById,
        switchBackend,
        getCurrentBackend
    };
}

console.log(`🔧 Backend wrapper initialized with provider: ${BACKEND_CONFIG.provider}`);
