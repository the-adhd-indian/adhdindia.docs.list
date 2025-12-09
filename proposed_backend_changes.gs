/**
 * PROPOSED BACKEND CHANGES FOR GOOGLE APPS SCRIPT
 *
 * To enable the "Add Review" feature, the backend script needs to handle POST requests
 * and write data to the "reviewsListGH" sheet (or "addReviewsGH" if that's the intended staging sheet).
 *
 * INSTRUCTIONS:
 * 1. Open your Google Apps Script project.
 * 2. Add the following functions to your `backend.gs` file (or replace existing if you have a doPost placeholder).
 * 3. Deploy the script as a Web App (New version) -> Access: Anyone.
 */

/**
 * Handle POST requests
 * Expects a JSON payload with action and data
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(10000); // Wait for up to 10 seconds

  try {
    const postData = JSON.parse(e.postData.contents);
    const action = postData.action;

    let result = {};

    if (action === "submitReview") {
      result = submitReview(postData.data);
    } else {
      result = { success: false, message: "Invalid action" };
    }

    return createCORSResponse(result);

  } catch (error) {
    return createCORSResponse({
      success: false,
      message: error.toString()
    });
  } finally {
    lock.releaseLock();
  }
}

/**
 * Submit a new review
 * Data object should contain:
 * {
 *   mhpid: string,
 *   responderName: string,
 *   rating: number,
 *   reviewText: string,
 *   userEmail: string (optional/from auth)
 * }
 */
function submitReview(data) {
  try {
    // Determine which sheet to write to.
    // Using 'reviewsListGH' directly or 'addReviewsGH' for moderation.
    // Let's assume 'addReviewsGH' for safety as implied by sheet names.
    const sheetName = "addReviewsGH";
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(sheetName);

    if (!sheet) {
      return { success: false, message: "Target sheet not found" };
    }

    const timestamp = new Date();
    // Generate a simple ID or use timestamp
    const reviewID = "R" + new Date().getTime();

    // Construct the row based on the columns defined in 'addReviewsGH'
    // This mapping needs to match your sheet columns exactly.
    // Based on 'reviewsListGH' structure from notebook:
    // [0] Title/ID (Wix) - skip/auto
    // [1] ID - skip
    // [2] Review ID
    // [3] ReviewMHPID (if separate?)
    // [4] MHP ID
    // [5] SSZ Timestamp
    // [6] Responder Name
    // ...
    // [12] Rating
    // [13] Review

    // Simplistic append for now:
    sheet.appendRow([
      "", // Title
      "", // ID
      reviewID,
      "", // ReviewMHPID
      data.mhpid,
      timestamp,
      data.responderName,
      "", // City
      "", // Prefix
      "", // First Name
      "", // Middle Name
      "", // Last Name
      data.rating,
      data.reviewText,
      "", // Self Promotion
      "Pending", // Status
      timestamp
    ]);

    return { success: true, message: "Review submitted for approval" };

  } catch (error) {
    Logger.log("Error in submitReview: " + error.toString());
    throw error;
  }
}
