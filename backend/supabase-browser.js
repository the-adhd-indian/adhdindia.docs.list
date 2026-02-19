/**
 * ============================================================================
 * Supabase Browser Client for ADHD Psychs Directory
 * Replaces Google Apps Script backend with direct database queries
 * ============================================================================
 * 
 * DATABASE SCHEMA REFERENCE:
 * 
 * cities (36 rows)
 * ├─ id: UUID (PK)
 * ├─ city_code: VARCHAR(10) (UNIQUE)
 * ├─ name: TEXT (UNIQUE)
 * ├─ alias: TEXT[]
 * ├─ province: TEXT
 * ├─ country: TEXT
 * ├─ is_active: BOOLEAN (default: true)
 * ├─ created_at: TIMESTAMPTZ
 * └─ updated_at: TIMESTAMPTZ
 * 
 * professionals (~500 rows)
 * ├─ id: UUID (PK)
 * ├─ mhp_code: VARCHAR(10) (UNIQUE)
 * ├─ prefix: TEXT
 * ├─ first_name: TEXT (NOT NULL)
 * ├─ middle_name: TEXT
 * ├─ last_name: TEXT (NOT NULL)
 * ├─ full_name: TEXT (GENERATED - auto from name parts)
 * ├─ slug: TEXT (UNIQUE)
 * ├─ profession: VARCHAR(100) (NOT NULL)
 * ├─ mode: TEXT[] (NOT NULL) - ["Online"], ["Offline"], or both
 * ├─ city_id: UUID (FK → cities.id) (NOT NULL)
 * ├─ address_city_id: UUID (FK → cities.id)
 * ├─ added_by: TEXT (NOT NULL)
 * ├─ profession_tags: TEXT[]
 * ├─ approach_tags: TEXT[]
 * ├─ modality_tags: TEXT[]
 * ├─ focus_area_tags: TEXT[]
 * ├─ target_group_tags: TEXT[]
 * ├─ contact_number: VARCHAR(20)
 * ├─ contact_email: TEXT
 * ├─ online_platforms: TEXT[]
 * ├─ consultation_fee_min: NUMERIC(10,2)
 * ├─ consultation_fee_max: NUMERIC(10,2)
 * ├─ consultation_charges: NUMERIC(10,2)
 * ├─ adhd_diagnosis_type: TEXT
 * ├─ prescribes_stimulants: TEXT
 * ├─ accept_prev_diagnosis: TEXT
 * ├─ adhd_specialist: TEXT
 * ├─ average_rating: NUMERIC(3,2) (default: 0.0)
 * ├─ review_count: INTEGER (default: 0)
 * ├─ approved_status: VARCHAR(20) (default: 'pending')
 * │   └─ Values: 'pending', 'approved', 'rejected', 'archived', 'hidden', 'retired'
 * ├─ is_verified: BOOLEAN (default: false)
 * ├─ is_claimed: BOOLEAN (default: false)
 * ├─ created_at: TIMESTAMPTZ
 * └─ updated_at: TIMESTAMPTZ
 * 
 * reviews (~400 rows)
 * ├─ id: UUID (PK)
 * ├─ review_code: VARCHAR(10) (UNIQUE)
 * ├─ professional_id: UUID (FK → professionals.id) (CASCADE DELETE)
 * ├─ mhp_code: VARCHAR(10) (kept for backward compat)
 * ├─ reviewer_name: TEXT (NOT NULL)
 * ├─ reviewer_city: TEXT (text fallback)
 * ├─ reviewer_city_id: UUID (FK → cities.id)
 * ├─ rating: INTEGER (1-5)
 * ├─ review_text: TEXT
 * ├─ is_self_promotion: BOOLEAN (default: false)
 * ├─ approved_status: TEXT (default: 'pending')
 * │   └─ Values: 'approved', 'pending', 'rejected', 'archived'
 * ├─ approved_by: TEXT
 * ├─ moderation_notes: TEXT
 * ├─ created_at: TIMESTAMPTZ
 * └─ updated_at: TIMESTAMPTZ
 * 
 * RLS POLICIES:
 * - Public users can only SELECT where approved_status = 'approved'
 * - Pending/rejected records are hidden from public
 * 
 * PERFORMANCE INDEXES:
 * - professionals: city_id, approved_status, profession, mode (GIN), slug
 * - reviews: professional_id, approved_status, created_at
 * - Compound: (city_id, approved_status), (professional_id, approved_status)
 * 
 * ============================================================================
 */

// ============================================================================
// CONFIGURATION - Load from config.js
// ============================================================================
if (!window.CONFIG || !window.CONFIG.SUPABASE) {
    const errorMsg = 'It\'s running in the wrong environment - contact admin.';
    console.error('⚠️ Supabase Configuration Error:', errorMsg);
    document.body.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: center; height: 100vh; background: #f8f9fa;">
            <div style="text-align: center; padding: 2rem; background: white; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); max-width: 500px;">
                <h2 style="color: #dc3545; margin-bottom: 1rem;">⚠️ Configuration Error</h2>
                <p style="color: #666; margin-bottom: 1.5rem;">${errorMsg}</p>
                <p style="color: #999; font-size: 0.9rem;">Please ensure config.js is loaded correctly.</p>
            </div>
        </div>
    `;
    throw new Error(errorMsg);
}

const SUPABASE_PROJECT_ID = window.CONFIG.SUPABASE.PROJECT_ID;
const SUPABASE_URL = window.CONFIG.SUPABASE.URL;
const SUPABASE_PUBLISHABLE_KEY = window.CONFIG.SUPABASE.PUBLISHABLE_KEY;

// USE PUBLISHABLE KEY FOR BROWSER (works with RLS policies)
const SUPABASE_API_KEY = SUPABASE_PUBLISHABLE_KEY; 

// Initialize Supabase client using CDN
const { createClient } = supabase;
const supabaseClient = createClient(SUPABASE_URL, SUPABASE_API_KEY);

// Log initialization
console.log('Supabase client initialized:', SUPABASE_URL);

if (!SUPABASE_API_KEY) {
  console.error('SUPABASE_API_KEY not configured!');
  console.error('Get it from: Supabase Dashboard → Settings → API Keys');
  console.error('Use either: Publishable key (sb_publishable_xxx) OR anon key (legacy JWT)');
}

// ============================================================================
// API FUNCTIONS (Replaces Google Apps Script backend.gs)
// ============================================================================

/**
 * Fetch dropdown filter options
 * Replaces: backend.gs → fetchDropdownData()
 * 
 * Returns unique cities, professions, and modes from approved professionals
 * All arrays include "Any" as the first option
 * 
 * @returns {Object} { cities: string[], professions: string[], modes: string[] }
 */
async function fetchDropdownData() {
  try {
    console.log('Fetching dropdown data...');

    // Fetch active cities (RLS allows only active cities)
    const { data: cities, error: citiesError } = await supabaseClient
      .from('cities')
      .select('name')
      .eq('is_active', true)
      .order('name');

    if (citiesError) throw citiesError;

    // Fetch unique professions and modes from approved professionals only
    const { data: professionals, error: profError } = await supabaseClient
      .from('professionals')
      .select('profession, mode')
      .eq('approved_status', 'approved');

    if (profError) throw profError;

    // Extract unique values
    const professionsSet = new Set();
    const modesSet = new Set();

    professionals.forEach(p => {
      if (p.profession) professionsSet.add(p.profession);
      if (p.mode && Array.isArray(p.mode)) {
        p.mode.forEach(m => modesSet.add(m));
      }
    });

    const result = {
      cities: ['Any', ...cities.map(c => c.name)],
      professions: ['Any', ...Array.from(professionsSet).sort()],
      modes: ['Any', ...Array.from(modesSet).sort()]
    };

    console.log(`Dropdown data: ${result.cities.length} cities, ${result.professions.length} professions, ${result.modes.length} modes`);
    return result;

  } catch (error) {
    console.error('Error fetching dropdown data:', error);
    throw error;
  }
}

/**
 * Fetch filtered professionals with review counts
 * Replaces: backend.gs → fetchFilteredData(city, profession, mode)
 * 
 * Filters professionals by city, profession, and consultation mode
 * City filter checks BOTH city name AND aliases (array contains)
 * 
 * @param {Object} filters - { city, profession, mode }
 * @returns {Array} Array of professional objects with city data
 */
async function fetchFilteredProfessionals(filters = {}) {
  try {
    const { city = 'Any', profession = 'Any', mode = 'Any' } = filters;
    console.log(`Filtering: city="${city}", profession="${profession}", mode="${mode}"`);

    // Step 1: Get matching city IDs if city filter is specified
    let cityIds = null;
    if (city && city !== 'Any') {
      const { data: cityMatches, error: cityError } = await supabaseClient
        .from('cities')
        .select('id, name, alias')
        .or(`name.eq.${city},alias.cs.{${city}}`)
        .eq('is_active', true);

      if (cityError) throw cityError;

      cityIds = cityMatches.map(c => c.id);
      console.log(`City "${city}" matched ${cityIds.length} city records`);
      
      // If no cities match, return empty array early
      if (cityIds.length === 0) {
        console.log('No matching cities found, returning empty results');
        return [];
      }
    }

    // Step 2: Query professionals with filters
    let query = supabaseClient
      .from('professionals')
      .select(`
        *,
        city:cities!city_id(name, province, alias),
        reviews:reviews!professional_id(
          id,
          reviewer_name,
          reviewer_city,
          reviewer_city_data:cities!reviewer_city_id(name),
          rating,
          review_text,
          created_at
        )
      `)
      .eq('approved_status', 'approved')
      .eq('reviews.approved_status', 'approved');

    // Apply city filter using the matched city IDs
    if (cityIds && cityIds.length > 0) {
      query = query.in('city_id', cityIds);
    }

    // Apply profession filter (exact match on profession field)
    if (profession && profession !== 'Any') {
      query = query.eq('profession', profession);
    }

    // Apply mode filter (array contains - checks if mode array includes this value)
    if (mode && mode !== 'Any') {
      query = query.contains('mode', [mode]);
    }

    // Order by review count (desc) and name
    query = query.order('review_count', { ascending: false })
                 .order('full_name');

    const { data, error } = await query;

    if (error) throw error;

    console.log(`Found ${data ? data.length : 0} professionals after all filters`);
    return data || [];

  } catch (error) {
    console.error('Error fetching professionals:', error);
    throw error;
  }
}

/**
 * Fetch single professional by ID with all reviews
 * Replaces: backend.gs → fetchDoctorById(mhpId)
 * 
 * Returns professional details and all approved reviews
 * 
 * @param {string} id - UUID or mhp_code
 * @returns {Object} { professional: {}, reviews: [] }
 */
async function fetchProfessionalById(id) {
  try {
    console.log(`Fetching professional: ${id}`);

    // Determine if id is UUID or mhp_code
    const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
    const filterField = isUUID ? 'id' : 'mhp_code';

    // Fetch professional with city data
    const { data: professional, error: profError } = await supabaseClient
      .from('professionals')
      .select(`
        *,
        city:cities!city_id(name, province),
        address_city_data:cities!address_city_id(name)
      `)
      .eq(filterField, id)
      .eq('approved_status', 'approved')
      .single();

    if (profError) {
      if (profError.code === 'PGRST116') {
        throw new Error('Professional not found or not approved');
      }
      throw profError;
    }

    // Fetch approved reviews for this professional
    const { data: reviews, error: reviewsError } = await supabaseClient
      .from('reviews')
      .select(`
        *,
        reviewer_city_data:cities!reviewer_city_id(name)
      `)
      .eq('professional_id', professional.id)
      .eq('approved_status', 'approved')
      .order('created_at', { ascending: false });

    if (reviewsError) throw reviewsError;

    console.log(`Found professional with ${reviews ? reviews.length : 0} reviews`);

    return {
      professional,
      reviews: reviews || []
    };

  } catch (error) {
    console.error('Error fetching professional:', error);
    throw error;
  }
}

/**
 * Submit a new review
 * 
 * Review will have approved_status = 'pending' and require moderation
 * 
 * @param {Object} reviewData - { professional_id, reviewer_name, reviewer_city, rating, review_text }
 * @returns {Object} Inserted review object
 */
async function submitReview(reviewData) {
  try {
    console.log('Submitting review...');

    // Generate review_code (REV + 4 digit random)
    const reviewCode = 'REV' + String(Math.floor(1000 + Math.random() * 9000));

    const { data, error } = await supabaseClient
      .from('reviews')
      .insert([{
        review_code: reviewCode,
        professional_id: reviewData.professional_id,
        reviewer_name: reviewData.reviewer_name,
        reviewer_city: reviewData.reviewer_city,
        rating: reviewData.rating,
        review_text: reviewData.review_text,
        approved_status: 'pending'
      }])
      .select()
      .single();

    if (error) throw error;

    console.log('Review submitted (pending approval):', data.review_code);
    return data;

  } catch (error) {
    console.error('Error submitting review:', error);
    throw error;
  }
}

/**
 * Submit a new professional
 * 
 * Professional will have approved_status = 'pending' and require moderation
 * 
 * @param {Object} professionalData - Professional details
 * @returns {Object} Inserted professional object
 */
async function submitProfessional(professionalData) {
  try {
    console.log('Submitting professional...');

    // Generate mhp_code (MHP + 4 digit random)
    const mhpCode = 'MHP' + String(Math.floor(1000 + Math.random() * 9000));

    const { data, error } = await supabaseClient
      .from('professionals')
      .insert([{
        mhp_code: mhpCode,
        ...professionalData,
        approved_status: 'pending'
      }])
      .select()
      .single();

    if (error) throw error;

    console.log('Professional submitted (pending approval):', data.mhp_code);
    return data;

  } catch (error) {
    console.error('Error submitting professional:', error);
    throw error;
  }
}

/**
 * Get statistics (total counts with breakdown by status)
 * 
 * ⚠️ OPTIONAL FEATURE - Not in original backend.gs
 * Use this to display aggregate stats on homepage, like:
 * "Browse 450+ verified professionals across 36 cities"
 * 
 * @returns {Object} { 
 *   totalCities, 
 *   totalProfessionals, 
 *   totalReviews,
 *   professionals: { pending, approved, rejected, archived, hidden, retired },
 *   reviews: { pending, approved, rejected, archived }
 * }
 */
async function getStatistics() {
  try {
    console.log('Fetching statistics...');

    // Get total counts
    const [citiesResult, professionalsResult, reviewsResult] = await Promise.all([
      supabaseClient.from('cities').select('*', { count: 'exact', head: true }),
      supabaseClient.from('professionals').select('*', { count: 'exact', head: true }),
      supabaseClient.from('reviews').select('*', { count: 'exact', head: true })
    ]);

    // Get professionals by status
    const [
      pendingProfs,
      approvedProfs,
      rejectedProfs,
      archivedProfs,
      hiddenProfs,
      retiredProfs
    ] = await Promise.all([
      supabaseClient.from('professionals').select('*', { count: 'exact', head: true }).eq('approved_status', 'pending'),
      supabaseClient.from('professionals').select('*', { count: 'exact', head: true }).eq('approved_status', 'approved'),
      supabaseClient.from('professionals').select('*', { count: 'exact', head: true }).eq('approved_status', 'rejected'),
      supabaseClient.from('professionals').select('*', { count: 'exact', head: true }).eq('approved_status', 'archived'),
      supabaseClient.from('professionals').select('*', { count: 'exact', head: true }).eq('approved_status', 'hidden'),
      supabaseClient.from('professionals').select('*', { count: 'exact', head: true }).eq('approved_status', 'retired')
    ]);

    // Get reviews by status
    const [
      pendingReviews,
      approvedReviews,
      rejectedReviews,
      archivedReviews
    ] = await Promise.all([
      supabaseClient.from('reviews').select('*', { count: 'exact', head: true }).eq('approved_status', 'pending'),
      supabaseClient.from('reviews').select('*', { count: 'exact', head: true }).eq('approved_status', 'approved'),
      supabaseClient.from('reviews').select('*', { count: 'exact', head: true }).eq('approved_status', 'rejected'),
      supabaseClient.from('reviews').select('*', { count: 'exact', head: true }).eq('approved_status', 'archived')
    ]);

    const stats = {
      totalCities: citiesResult.count || 0,
      totalProfessionals: professionalsResult.count || 0,
      totalReviews: reviewsResult.count || 0,
      professionals: {
        pending: pendingProfs.count || 0,
        approved: approvedProfs.count || 0,
        rejected: rejectedProfs.count || 0,
        archived: archivedProfs.count || 0,
        hidden: hiddenProfs.count || 0,
        retired: retiredProfs.count || 0
      },
      reviews: {
        pending: pendingReviews.count || 0,
        approved: approvedReviews.count || 0,
        rejected: rejectedReviews.count || 0,
        archived: archivedReviews.count || 0
      }
    };

    console.log('Statistics summary:', {
      professionals: `${stats.professionals.approved} approved, ${stats.professionals.pending} pending, ${stats.professionals.rejected} rejected`,
      reviews: `${stats.reviews.approved} approved, ${stats.reviews.pending} pending, ${stats.reviews.rejected} rejected`
    });

    return stats;

  } catch (error) {
    console.error('Error fetching statistics:', error);
    throw error;
  }
}

// ============================================================================
// ============================================================================
// EXPORT API
// ============================================================================

/**
 * Fetch all feedback submissions from Supabase
 * Used by admin feedback page
 * 
 * @returns {Array} Array of feedback objects
 */
async function getAllFeedback() {
  try {
    console.log('Fetching all feedback from Supabase...');
    
    const { data, error } = await supabaseClient
      .from('user_feedback')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    
    console.log(`Fetched ${data?.length || 0} feedback submissions`);
    return data || [];
  } catch (error) {
    console.error('Error fetching feedback:', error);
    throw error;
  }
}

// Create feedback client using same credentials (reuse existing SUPABASE_URL and SUPABASE_API_KEY)
const feedbackClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_API_KEY);

window.supabaseAPI = {
  supabaseClient,
  feedbackClient,
  fetchDropdownData,
  fetchFilteredProfessionals,
  fetchProfessionalById,
  submitReview,
  submitProfessional,
  getStatistics,
  getAllFeedback,
  // Add Supabase client methods for feedback
  from: (table) => feedbackClient.from(table)
};
