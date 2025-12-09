// src/lib/api.ts

const BACKEND_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbz1CJ1ptnMgFiPO1RaO2cayHTY_Bgrk0pRYgSi2YFF8gmCIyArPllQQaXwO2t5D8l5SmA/exec";

export interface Doctor {
  id: string;
  mhpid: string;
  name: string;
  profession: string;
  city: string;
  contact: string;
  mode: string | string[];
  reviewCount: number;
  raw: any[]; // Store the raw array if needed for extra fields
}

export interface Review {
  id: string;
  mhpid: string;
  responderName: string;
  rating: number;
  reviewText: string;
  date: string;
}

export interface DoctorWithReviews {
  doctor: Doctor;
  reviews: Review[];
}

export interface DropdownData {
  cities: string[];
  professions: string[];
  modes: string[];
}

/**
 * Fetch dropdown data for cities, professions, and modes
 */
export async function fetchDropdownData(): Promise<DropdownData> {
  try {
    const response = await fetch(`${BACKEND_SCRIPT_URL}?action=fetchDropdownData`);
    if (!response.ok) {
       throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching dropdown data:", error);
    return { cities: [], professions: [], modes: [] };
  }
}

/**
 * Fetch filtered doctors and their reviews
 */
export async function fetchDoctorsData(filters: { city: string; profession: string; mode: string }): Promise<DoctorWithReviews[]> {
  try {
    const queryParams = new URLSearchParams({
      action: "fetchFilteredData",
      city: filters.city || "Any",
      profession: filters.profession || "Any",
      mode: filters.mode || "Any",
    });

    const response = await fetch(`${BACKEND_SCRIPT_URL}?${queryParams}`);
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();

    // Map raw data to typed interfaces
    return data.map((item: any) => {
      const docRow = item.doctor;

      // Parse mode (can be string or JSON string array)
      let parsedMode = docRow[20];
      try {
        if (typeof parsedMode === 'string' && (parsedMode.startsWith('[') || parsedMode.includes(','))) {
           const jsonParsed = JSON.parse(parsedMode);
           parsedMode = Array.isArray(jsonParsed) ? jsonParsed : parsedMode.split(',').map((s: string) => s.trim());
        }
      } catch (e) {
        // keep as is
      }

      const doctor: Doctor = {
        id: docRow[1] || "",
        mhpid: docRow[2],
        name: `${docRow[6]} ${docRow[7]} ${docRow[8]} ${docRow[9]}`.replace(/\s+/g, ' ').trim(),
        profession: docRow[10],
        city: docRow[12],
        contact: docRow[17],
        mode: parsedMode,
        reviewCount: item.reviews.length,
        raw: docRow
      };

      const reviews: Review[] = item.reviews.map((revRow: any) => ({
        id: revRow[2],
        mhpid: revRow[4],
        responderName: revRow[6], // Or build from name parts
        rating: Number(revRow[12]),
        reviewText: revRow[13],
        date: revRow[3] // Timestamp
      }));

      return { doctor, reviews };
    });

  } catch (error) {
    console.error("Error fetching filtered data:", error);
    return [];
  }
}
