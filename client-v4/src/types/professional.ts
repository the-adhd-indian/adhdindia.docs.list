import type { Review } from "./review";

export type Professional = {
  mhp_code: string;

  prefix: string | null;
  first_name: string;
  middle_name: string | null;
  last_name: string;
  full_name: string;

  slug: string;

  profession: string;

  mode: string[];

  city: string | null;

  address1: string | null;
  address2: string | null;
  address3: string | null;
  province: string | null;
  pincode: string | null;

  contact_number: number | null;
  contact_whatsapp: number | null;
  contact_email: string | null; 

  online_platforms: string[] | null;
  online_website_url: string | null;
  online_instagram_url: string | null;
  online_notes: string | null;

  offline_booking_methods: string[] | null;

  consultation_fee_min: number | null;
  consultation_fee_max: number | null;
  consultation_charges: number | null;
  charges_notes: string | null;

  diagnosis_charges: number | null;
  diagnosis_notes: string | null;

  adhd_diagnosis_type: string | null;
  prescribes_stimulants: string | null;
  accept_prev_diagnosis: string | null;
  adhd_specialist: string | null;

  profession_tags: string[] | null;
  target_group_tags: string[] | null;
  focus_area_tags: string[] | null;
  modality_tags: string[] | null;
  approach_tags: string[] | null;

  average_rating: number | null;
  review_count: number | null;

  avatar_url: string | null;

  approved_status: string;

  reviews: Review[];
};