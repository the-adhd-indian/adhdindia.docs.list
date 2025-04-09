// Replace with your Google Sheet ID
const SHEET_ID = "14LTJwf-_yPlF76BlNAHqcF8gOiC5hgnUqlAtApL2iSw";

// Sheet names
const DOCTORS_SHEET = "db_doctorsList";
const REVIEWS_SHEET = "db_reviewsRatings";
const PREPROCESSING_SHEET = "db_preprocessing";

/**
 * Handle GET requests
 */
function doGet(e) {
    const action = e.parameter.action;
  
    if (action === "fetchDropdownData") {
      return fetchDropdownData();
    } else if (action === "fetchFilteredData") {
      const city = e.parameter.city || "Any";
      const profession = e.parameter.profession || "Any";
      const mode = e.parameter.mode || "Any";
      return fetchFilteredData(city, profession, mode);
    }
  
    return ContentService.createTextOutput(
      JSON.stringify({ error: "Invalid action" })
    ).setMimeType(ContentService.MimeType.JSON);
  }
  
  /**
   * Fetch dropdown data
   */
  function fetchDropdownData() {
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(PREPROCESSING_SHEET);
    const data = sheet.getDataRange().getValues();
  
    const cities = [];
    const professions = [];
    const modes = [];
  
    for (let i = 1; i < data.length; i++) {
      if (data[i][1]) cities.push(data[i][1]); // CitiesList
      if (data[i][2]) professions.push(data[i][2]); // PsychList
      if (data[i][3]) modes.push(data[i][3]); // ModeList
    }
  
    const response = {
      cities: [...new Set(cities)], // Remove duplicates
      professions: [...new Set(professions)],
      modes: [...new Set(modes)],
    };
  
    return ContentService.createTextOutput(JSON.stringify(response))
      .setMimeType(ContentService.MimeType.JSON);
  }
  
  /**
   * Fetch filtered doctors and their reviews
   */
  function fetchFilteredData(city, profession, mode) {
    const doctorsSheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(DOCTORS_SHEET);
    const reviewsSheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(REVIEWS_SHEET);
  
    const doctorsData = doctorsSheet.getDataRange().getValues();
    const reviewsData = reviewsSheet.getDataRange().getValues();
  
    // Filter doctors based on criteria
    const filteredDoctors = doctorsData.filter((row, index) => {
      if (index === 0) return false; // Skip header row
  
      // City filter: If "Any" is selected, include all cities
      const cityMatch = city === "Any" || row[8] === city;
  
      // Profession filter: Handle specific cases for Psychiatrist, Psychologist, etc.
      const professionMatch =
        profession === "Any" ||
        (profession === "Psychiatrist" && (row[9] === "Psychiatrist" || row[9] === "Neuropsychiatrist")) ||
        (profession === "Psychologist" && (row[9] === "Psychologist" || row[9] === "Neuropsychologist")) ||
        row[9] === profession;
  
      // Mode filter: Handle "Online", "Offline", and "Both"
      const modeMatch =
        mode === "Any" ||
        (mode === "Online" && (row[10] === "Online" || row[10] === "Both")) ||
        (mode === "Offline" && (row[10] === "Offline" || row[10] === "Both")) ||
        row[10] === mode;
  
      return cityMatch && professionMatch && modeMatch;
    });
  
    // Map reviews to their respective doctors
    const doctorsWithReviews = filteredDoctors.map((doctor) => {
      const doctorId = doctor[0]; // Assuming Doctor ID is in column 0
      const doctorReviews = reviewsData.filter((review, index) => {
        if (index === 0) return false; // Skip header row
        return review[1] === doctorId; // Match Doctor ID
      });
      return { doctor, reviews: doctorReviews };
    });
  
    return ContentService.createTextOutput(JSON.stringify(doctorsWithReviews))
      .setMimeType(ContentService.MimeType.JSON);
  }