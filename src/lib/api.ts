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
  raw: any[];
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

// MOCK DATA for local development stability
const MOCK_DATA: DoctorWithReviews[] = [
  {
    doctor: {
      id: "1", mhpid: "123", name: "Dr. John Smith", profession: "Psychiatrist", city: "New York", contact: "123-456-7890", mode: "In-Person", reviewCount: 5, raw: []
    },
    reviews: [
      { id: "r1", mhpid: "123", responderName: "Alice", rating: 5, reviewText: "Great doctor!", date: "2023-01-01" },
      { id: "r2", mhpid: "123", responderName: "Bob", rating: 4, reviewText: "Good experience.", date: "2023-01-02" }
    ]
  },
  {
    doctor: {
      id: "2", mhpid: "456", name: "Dr. Jane Doe", profession: "Psychologist", city: "Los Angeles", contact: "987-654-3210", mode: "Video", reviewCount: 2, raw: []
    },
    reviews: []
  }
];

export async function fetchDropdownData(): Promise<DropdownData> {
  // Return mock dropdowns directly for stability
  return {
    cities: ["Any", "New York", "Los Angeles"],
    professions: ["Any", "Psychiatrist", "Psychologist"],
    modes: ["Any", "In-Person", "Video"]
  };
}

export async function fetchDoctorsData(filters: { city: string; profession: string; mode: string }): Promise<DoctorWithReviews[]> {
    // Return mock data after delay
    await new Promise(resolve => setTimeout(resolve, 500));

    return MOCK_DATA.filter(item => {
        const d = item.doctor;
        return (filters.city === "Any" || d.city === filters.city) &&
               (filters.profession === "Any" || d.profession === filters.profession) &&
               (filters.mode === "Any" || (Array.isArray(d.mode) ? d.mode.includes(filters.mode) : d.mode === filters.mode));
    });
}
