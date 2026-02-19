/**
 * Google Apps Script Backend for ADHD Psychs Directory
 * 
 * Features:
 * - Fetch dropdown data (cities, professions, modes)
 * - Fetch filtered doctors with reviews
 * - No server-side caching (client-side cache handles it)
 * - Simple, maintainable code
 */

// Google Sheet ID
const SHEET_ID = "14LTJwf-_yPlF76BlNAHqcF8gOiC5hgnUqlAtApL2iSw";

// Sheet names
const DOCTORS_SHEET = "doctorsListGH";
const REVIEWS_SHEET = "reviewsListGH";
const ADD_DOCTORS_SHEET = "addDoctorsGH";
const ADD_REVIEWS_SHEET = "addReviewsGH";
const ADD_UPDATES_SHEET = "addUpdatesGH";

/**
 * Handle GET requests
 * This is the entry point for all API calls from the frontend
 */
function doGet(e) {
  try {  
    const action = e.parameter.action;

    let jsonData;
  
    if (action === "fetchDropdownData") {
      jsonData = fetchDropdownData();
      
    } else if (action === "fetchFilteredData") {
      const city = e.parameter.city || "Any";
      const profession = e.parameter.profession || "Any";
      const mode = e.parameter.mode || "Any";
      jsonData = fetchFilteredData(city, profession, mode);
      
    } else if (action === "fetchDoctorById") {
      const id = e.parameter.id;
      jsonData = fetchDoctorById(id);
      
    } else {
      jsonData = { 
        error: "Invalid action. Use 'fetchDropdownData', 'fetchFilteredData', or 'fetchDoctorById'" 
      };
    }
  
    return createCORSResponse(jsonData);
  
  } catch (error) {
    Logger.log("Error in doGet: " + error.toString());
    return createCORSResponse({ 
      error: error.toString(),
      stack: error.stack 
    });
  }
}

/**
 * Create JSON response with proper CORS headers
 * This ensures the frontend can access the API
 */
function createCORSResponse(data) {
  const output = ContentService.createTextOutput(JSON.stringify(data));
  output.setMimeType(ContentService.MimeType.JSON);
  
  // Add CORS headers to allow cross-origin requests
  output.setHeader('Access-Control-Allow-Origin', '*');
  output.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  output.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  return output;
}

/**
 * Handle OPTIONS requests for CORS preflight
 */
function doOptions(e) {
  const output = ContentService.createTextOutput('');
  output.setHeader('Access-Control-Allow-Origin', '*');
  output.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  output.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  return output;
}

/**
 * Fetch dropdown data for filters
 * Returns unique cities, professions, and consultation modes
 * Only from approved doctors
 */
function fetchDropdownData() {
  try {
    Logger.log("Fetching dropdown data from doctorsListGH");
    
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(DOCTORS_SHEET);
    const data = sheet.getDataRange().getValues();

    const citiesSet = new Set();
    const professionsSet = new Set();
    const modesSet = new Set();

    // Process each row (skip header at index 0)
    for (let i = 1; i < data.length; i++) {
      const row = data[i];

      // Only process approved doctors
      if (row[35] !== "Approved") continue;
      
      // Collect cities from [12] expertCity
      if (row[12] && row[12].toString().trim() !== "") {
        citiesSet.add(row[12].toString().trim());
      }
      
      // Collect professions from [10] profession
      if (row[10] && row[10].toString().trim() !== "") {
        professionsSet.add(row[10].toString().trim());
      }

      // Collect modes from [20] consultationMode
      // Can be: ["Online"], ["Offline"], or ["Online", "Offline"]
      if (row[20]) {
        let modeArray = row[20];
        
        // Parse if it's stored as a string
        if (typeof modeArray === 'string') {
          try {
            // Try parsing as JSON array: '["Online", "Offline"]'
            modeArray = JSON.parse(modeArray);
          } catch (e) {
            // If parsing fails, try splitting by comma: 'Online, Offline'
            modeArray = modeArray.split(',').map(m => m.trim());
          }
        }
        
        // Add each mode to the set
        if (Array.isArray(modeArray)) {
          modeArray.forEach(mode => {
            if (mode && mode.toString().trim() !== "") {
              modesSet.add(mode.toString().trim());
            }
          });
        } else if (modeArray && modeArray.toString().trim() !== "") {
          modesSet.add(modeArray.toString().trim());
        }
      }
    }

    // Convert sets to sorted arrays
    // Filter out "Any" if it somehow got added
    // Prepend "Any" to the beginning
    const citiesArray = Array.from(citiesSet)
      .filter(c => c !== "Any")
      .sort();
      
    const professionsArray = Array.from(professionsSet)
      .filter(p => p !== "Any")
      .sort();
      
    const modesArray = Array.from(modesSet)
      .filter(m => m !== "Any")
      .sort();
    
    const response = {
      cities: ["Any", ...citiesArray],
      professions: ["Any", ...professionsArray],
      modes: ["Any", ...modesArray]
    };
    
    Logger.log("Dropdown data fetched successfully");
    Logger.log("Cities: " + response.cities.length);
    Logger.log("Professions: " + response.professions.length);
    Logger.log("Modes: " + response.modes.length);

    return response;
    
  } catch (error) {
    Logger.log("Error in fetchDropdownData: " + error.toString());
    throw error;
  }
}

/**
 * Fetch filtered doctors and their reviews
 * Filters by city, profession, and consultation mode
 * Returns array of { doctor: [], reviews: [] }
 */
function fetchFilteredData(city, profession, mode) {
  try {
    Logger.log("Fetching filtered data");
    Logger.log("Filters - City: " + city + ", Profession: " + profession + ", Mode: " + mode);
    
    const doctorsSheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(DOCTORS_SHEET);
    const reviewsSheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(REVIEWS_SHEET);

    const doctorsData = doctorsSheet.getDataRange().getValues();
    const reviewsData = reviewsSheet.getDataRange().getValues();

    // Filter doctors based on criteria
    const filteredDoctors = doctorsData.filter((row, index) => {
      if (index === 0) return false; // Skip header row

      // Only approved doctors
      if (row[35] !== "Approved") return false;

      // City filter
      const cityMatch = city === "Any" || row[12] === city;

      // Profession filter
      const professionMatch = profession === "Any" || row[10] === profession;

      // Mode filter: Handle "Online", "Offline", and "Both"
      let modeMatch = mode === "Any";

      if (!modeMatch && row[20]) {
        let modeArray = row[20];

        // Parse if it's stored as string
        if (typeof modeArray === 'string') {
          try {
            // Parse '["Online", "Offline"]' to actual array
            modeArray = JSON.parse(modeArray);
          } catch (e) {
            // Fallback: split 'Online, Offline' by comma
            modeArray = modeArray.split(',').map(m => m.trim());
          }
        }

        // Check if selected mode is in the array
        if (Array.isArray(modeArray)) {
          modeMatch = modeArray.includes(mode);
        } else {
          // Fallback: direct string comparison
          modeMatch = modeArray === mode;
        }
      }

      return cityMatch && professionMatch && modeMatch;
    });
    
    Logger.log("Found " + filteredDoctors.length + " matching doctors");

    // Map reviews to their respective doctors
    const doctorsWithReviews = filteredDoctors.map((doctor) => {
      const doctorMHPID = doctor[2]; // MHPID is in column [2]

      const doctorReviews = reviewsData.filter((review, index) => {
        if (index === 0) return false; // Skip header row

        // Check if review is approved
        const reviewStatus = review[15];
        const isApproved = reviewStatus === "Approved" || 
                          reviewStatus === true || 
                          reviewStatus === "TRUE" || 
                          reviewStatus === "true";

        if (!isApproved) return false;

        // Match review to doctor by MHPID
        return review[4] === doctorMHPID;
      });
      
      return { 
        doctor: doctor, 
        reviews: doctorReviews 
      };
    });
    
    Logger.log("Returning " + doctorsWithReviews.length + " doctors with reviews");

    return doctorsWithReviews;
    
  } catch (error) {
    Logger.log("Error in fetchFilteredData: " + error.toString());
    throw error;
  }
}

/**
 * ============================================
 * TEST FUNCTIONS
 * Run these manually in Apps Script editor
 * ============================================
 */

/**
 * Test fetchDropdownData
 * Should return cities, professions, modes
 */
function testFetchDropdownData() {
  Logger.log("=== Testing fetchDropdownData ===");
  
  try {
    const result = fetchDropdownData();
    
    Logger.log("\nCities (" + result.cities.length + "):");
    Logger.log(JSON.stringify(result.cities));
    
    Logger.log("\nProfessions (" + result.professions.length + "):");
    Logger.log(JSON.stringify(result.professions));
    
    Logger.log("\nModes (" + result.modes.length + "):");
    Logger.log(JSON.stringify(result.modes));
    
    Logger.log("\n✓ Test passed!");
    
  } catch (error) {
    Logger.log("\n✗ Test failed!");
    Logger.log("Error: " + error.toString());
  }
}

/**
 * Test fetchFilteredData with no filters (All doctors)
 */
function testFetchFilteredDataAll() {
  Logger.log("=== Testing fetchFilteredData (Any/Any/Any) ===");
  
  try {
    const result = fetchFilteredData("Any", "Any", "Any");
    
    Logger.log("\nTotal doctors found: " + result.length);
    
    if (result.length > 0) {
      const firstDoctor = result[0];
      Logger.log("\nFirst doctor:");
      Logger.log("  Name: " + firstDoctor.doctor[6] + " " + firstDoctor.doctor[7] + " " + firstDoctor.doctor[9]);
      Logger.log("  Profession: " + firstDoctor.doctor[10]);
      Logger.log("  City: " + firstDoctor.doctor[12]);
      Logger.log("  Mode: " + firstDoctor.doctor[20]);
      Logger.log("  Reviews: " + firstDoctor.reviews.length);
      
      if (firstDoctor.reviews.length > 0) {
        Logger.log("\n  First review:");
        Logger.log("    Rating: " + firstDoctor.reviews[0][12]);
        Logger.log("    Review: " + firstDoctor.reviews[0][13].substring(0, 100) + "...");
      }
    }
    
    Logger.log("\n✓ Test passed!");
    
  } catch (error) {
    Logger.log("\n✗ Test failed!");
    Logger.log("Error: " + error.toString());
  }
}

/**
 * Test fetchFilteredData with specific filters
 */
function testFetchFilteredDataSpecific() {
  Logger.log("=== Testing fetchFilteredData with Specific Filters ===");
  
  try {
    // Test 1: Specific city
    Logger.log("\n--- Test 1: Mumbai + Any + Any ---");
    const result1 = fetchFilteredData("Mumbai", "Any", "Any");
    Logger.log("Results: " + result1.length);
    
    // Test 2: Specific profession
    Logger.log("\n--- Test 2: Any + Psychiatrist + Any ---");
    const result2 = fetchFilteredData("Any", "Psychiatrist", "Any");
    Logger.log("Results: " + result2.length);
    
    // Test 3: Specific mode
    Logger.log("\n--- Test 3: Any + Any + Online ---");
    const result3 = fetchFilteredData("Any", "Any", "Online");
    Logger.log("Results: " + result3.length);
    
    // Test 4: Combined filters
    Logger.log("\n--- Test 4: Mumbai + Psychiatrist + Online ---");
    const result4 = fetchFilteredData("Mumbai", "Psychiatrist", "Online");
    Logger.log("Results: " + result4.length);
    
    if (result4.length > 0) {
      Logger.log("\nFirst matching doctor:");
      Logger.log("  Name: " + result4[0].doctor[7] + " " + result4[0].doctor[9]);
      Logger.log("  Profession: " + result4[0].doctor[10]);
      Logger.log("  City: " + result4[0].doctor[12]);
      Logger.log("  Mode: " + result4[0].doctor[20]);
    }
    
    Logger.log("\n✓ All tests passed!");
    
  } catch (error) {
    Logger.log("\n✗ Test failed!");
    Logger.log("Error: " + error.toString());
  }
}

/**
 * Test edge cases
 */
function testEdgeCases() {
  Logger.log("=== Testing Edge Cases ===");
  
  try {
    // Test empty city
    Logger.log("\n--- Test: Empty city parameter ---");
    const result1 = fetchFilteredData("", "Any", "Any");
    Logger.log("Results (should treat as 'Any'): " + result1.length);
    
    // Test case sensitivity
    Logger.log("\n--- Test: Case sensitivity ---");
    const result2 = fetchFilteredData("mumbai", "Any", "Any");
    Logger.log("Results (lowercase city): " + result2.length);
    
    const result3 = fetchFilteredData("Mumbai", "Any", "Any");
    Logger.log("Results (proper case city): " + result3.length);
    
    // Test mode with doctors who have both Online and Offline
    Logger.log("\n--- Test: Mode filtering with 'Both' doctors ---");
    const resultOnline = fetchFilteredData("Any", "Any", "Online");
    const resultOffline = fetchFilteredData("Any", "Any", "Offline");
    Logger.log("Online results: " + resultOnline.length);
    Logger.log("Offline results: " + resultOffline.length);
    Logger.log("Note: Doctors with both modes should appear in both results");
    
    Logger.log("\n✓ Edge case tests completed!");
    
  } catch (error) {
    Logger.log("\n✗ Test failed!");
    Logger.log("Error: " + error.toString());
  }
}

/**
 * Run all tests
 */
function runAllTests() {
  Logger.log("╔════════════════════════════════════════╗");
  Logger.log("║   Running All Backend Tests           ║");
  Logger.log("╚════════════════════════════════════════╝");
  
  testFetchDropdownData();
  Logger.log("\n" + "─".repeat(50) + "\n");
  
  testFetchFilteredDataAll();
  Logger.log("\n" + "─".repeat(50) + "\n");
  
  testFetchFilteredDataSpecific();
  Logger.log("\n" + "─".repeat(50) + "\n");
  
  testEdgeCases();
  
  Logger.log("\n╔════════════════════════════════════════╗");
  Logger.log("║   All Tests Completed!                 ║");
  Logger.log("╚════════════════════════════════════════╝");
}

/**
 * Fetch single doctor by MHPID
 * Returns doctor data with reviews
 */
function fetchDoctorById(mhpid) {
  try {
    Logger.log("Fetching doctor by ID: " + mhpid);
    
    const doctorsSheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(DOCTORS_SHEET);
    const reviewsSheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(REVIEWS_SHEET);
    
    const doctorsData = doctorsSheet.getDataRange().getValues();
    const reviewsData = reviewsSheet.getDataRange().getValues();
    
    // Find doctor by MHPID
    const doctor = doctorsData.find((row, index) => {
      if (index === 0) return false; // Skip header
      return row[2] === mhpid && row[35] === "Approved"; // MHPID and status
    });
    
    if (!doctor) {
      Logger.log("Doctor not found: " + mhpid);
      return { error: "Doctor not found" };
    }
    
    // Get reviews for this doctor
    const reviews = reviewsData.filter((review, index) => {
      if (index === 0) return false; // Skip header
      const reviewStatus = review[15];
      const isApproved = reviewStatus === "Approved" || reviewStatus === true || reviewStatus === "TRUE";
      return review[2] === mhpid && isApproved; // Match MHPID and approved status
    });
    
    Logger.log("Found doctor with " + reviews.length + " reviews");
    
    return {
      doctor: doctor,
      reviews: reviews
    };
    
  } catch (error) {
    Logger.log("Error in fetchDoctorById: " + error.toString());
    return { error: error.toString() };
  }
}

/**
 * ============================================
 * COLUMN REFERENCE FOR doctorsListGH
 * ============================================
 * [0]  = Title
 * [1]  = ID (used by Wix)
 * [2]  = MHPID (Primary ID)
 * [3]  = Timestamp (SSZ Timestamp used by Wix)
 * [4]  = addedByName
 * [5]  = addedByCity
 * [6]  = prefix
 * [7]  = firstName
 * [8]  = middleName
 * [9]  = lastName
 * [10] = profession
 * [11] = professionTags
 * [12] = expertCity
 * [13] = expertCityID (used by Wix)
 * [14] = addressLine1
 * [15] = addressLine2
 * [16] = addressLine3
 * [17] = contactPhone
 * [18] = contactEmail
 * [19] = contactWhatsApp
 * [20] = consultationMode
 * [21] = onlineNotes
 * [22] = onlinePlatform
 * [23] = onlineWebsite
 * [24] = offlineBookingMethod
 * [25] = consultationCharges
 * [26] = chargesNotes
 * [27] = adhdDiagnosisType
 * [28] = diagnosisCharges
 * [29] = diagnosisNotes
 * [30] = prescribesStimulants
 * [31] = acceptPrevDiagnosis
 * [32] = adhdSpecialist
 * [33] = specialistTags
 * [34] = averageRating
 * [35] = status (Approved/Pending)
 * [36] = timestamp Value
 */

/**
 * ============================================
 * COLUMN REFERENCE FOR reviewsListGH
 * ============================================
 * [0]  = Title
 * [1]  = ID (used by Wix)
 * [2]  = Review ID
 * [3]  = ReviewMHPID
 * [4]  = MHP ID (matches doctorsListGH MHPID)
 * [5]  = SSZ Timestamp (used by Wix)
 * [6]  = Responder Name
 * [7]  = Responder City
 * [8]  = Prefix
 * [9]  = First Name
 * [10] = Middle Name
 * [11] = Last Name
 * [12] = Rating
 * [13] = Review
 * [14] = Self Promotion
 * [15] = status (Approved/Pending)
 * [16] = Timestamp Value
 */