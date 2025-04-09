const SHEET_API_URL = "https://script.google.com/macros/s/AKfycbx8a623mVhoCyxO6k9QHK6MDnC8-1RYSk-TnmMNaO7hnLxhqVTaz4P0KEMjctL9me473w/exec"; // Replace with your Google Apps Script Web App URL

/**
 * Fetch dropdown data for cities, professions, and modes
 */
export async function fetchDropdownData() {
    try {
        const response = await fetch(`${SHEET_API_URL}?action=fetchDropdownData`);
        const data = await response.json();
        return data; // Returns { cities, professions, modes }
    } catch (error) {
        console.error("Error fetching dropdown data:", error);
        return { cities: [], professions: [], modes: [] };
    }
}

/**
 * Fetch filtered doctors and their reviews
 */
export async function fetchDoctorsData(filters) {
    try {
        const queryParams = new URLSearchParams({
            action: "fetchFilteredData",
            city: filters.city || "Any",
            profession: filters.profession || "Any",
            mode: filters.mode || "Any",
        });
        const response = await fetch(`${SHEET_API_URL}?${queryParams}`);
        const data = await response.json();
        return data; // Returns an array of { doctor, reviews }
    } catch (error) {
        console.error("Error fetching filtered data:", error);
        return [];
    }
}