import { t } from "elysia";
/* ============================================================================
 * REQUEST SCHEMAS
 * ========================================================================== */


export const SearchSchema = t.Object({
  city: t.Optional(t.String()),
  profession: t.Optional(
    t.Union([
      t.Literal("any"),
      t.Literal("psychiatrist"),
      t.Literal("therapist"),
      t.Literal("coach"),
    ]),
  ),
  mode: t.Optional(
    t.Union([
      t.Literal("any"),
      t.Literal("online"),
      t.Literal("offline"),
    ]),
  ),
  page: t.Optional(t.Numeric({ minimum: 1, default: 1 })),
  limit: t.Optional(t.Numeric({ minimum: 1, maximum: 50, default: 10 })),
});

export const AddExpertSchema = t.Object({
  // Basic Info
  submitter_name: t.String({ minLength: 2 }),
  name: t.String({ minLength: 2 }),
  profession: t.String({
    enum: ["any", "psychiatrist", "therapist", "coach"],
  }),
  city: t.String({ minLength: 2 }),
  state: t.String({ minLength: 2 }),
  mode: t.Array(t.String({ enum: ["any", "online", "offline"] })),
  avatar_color: t.Optional(t.String()),

  // Contact
  contact: t.Object({
    phone: t.Optional(t.String()),
    email: t.Optional(t.String()),
    whatsapp: t.Optional(t.String()),
    website: t.Optional(t.String()),
    address: t.Optional(t.String()),
    platform: t.Optional(t.String()), // ← added (online platform)
  }),

  // Consultation
  consultation: t.Object({
    fee: t.Optional(t.String()), // ← changed to String (free text)
    online_platforms: t.Optional(t.Array(t.String())),
    online_notes: t.Optional(t.String()),
    inperson_notes: t.Optional(t.String()),
    diagnosis_fee: t.Optional(t.String()), // ← added
  }),

  // ADHD Info
  adhd_info: t.Object({
    diagnoses_adhd: t.Optional(t.Boolean()),
    diagnosis_type: t.Optional(
      // ← added
      t.String({ enum: ["standardised", "provisional", "none", "unknown"] }),
    ),
    prescribes_stimulants: t.Optional(t.Boolean()),
    stimulants_type: t.Optional(
      // ← added
      t.String({ enum: ["online", "inperson_only", "no", "unknown"] }),
    ),
    accepts_prev_diagnosis: t.Optional(t.Boolean()),
    prev_diagnosis_type: t.Optional(
      // ← added
      t.String({ enum: ["all", "standardised_only", "no", "unknown"] }),
    ),
    is_specialist: t.Optional(t.Boolean()),
    is_adult_specialist: t.Optional(
      // ← added
      t.String({ enum: ["yes", "no", "unknown"] }),
    ),
    diagnosis_notes: t.Optional(t.String()),
  }),

  // Professional Info
  professional_info: t.Object({
    target_groups: t.Optional(t.Array(t.String())),
    focus_areas: t.Optional(t.Array(t.String())),
    modality: t.Optional(t.Array(t.String())),
    approach: t.Optional(t.Array(t.String())),
  }),

  // First review from submitter
  experience: t.String({ minLength: 10 }),
});

export const AddReviewSchema = t.Object({
  username: t.String({ minLength: 2 }),
  rating: t.Number({ minimum: 1, maximum: 5 }),
  review: t.String({ minLength: 10 }),
  city: t.Optional(t.String()),
});

/* ============================================================================
 * DATABASE SCHEMAS
 * ========================================================================== */

export const ReviewSchema = t.Object({
  id: t.String(),
  review_code: t.String(),
  
  professional_id: t.String(),
  mhp_code: t.String(),
  
  reviewer_id: t.String(),
  reviewer_name: t.String(),
  reviewer_city: t.Nullable(t.String()),
  reviewer_city_id: t.Nullable(t.String()),
  
  rating: t.Number(),
  
  review_text: t.String(),
  
  is_self_promotion: t.Boolean(),

  created_at: t.Optional(t.String()),
  
  approved_status: t.String()
});


export const PaginationSchema = t.Object({
  total: t.Number(),
  page: t.Number(),
  limit: t.Number(),
  totalPages: t.Number(),
});


export const ExpertSchema = t.Object({
  id: t.String(),
  mhp_code: t.String(),

  prefix: t.Nullable(t.String()),
  first_name: t.String(),
  middle_name: t.Nullable(t.String()),
  last_name: t.String(),
  full_name: t.String(),

  slug: t.String(),

  profession: t.String(),

  mode: t.Array(t.String()),

  city: t.Nullable(t.String()),
  city_id: t.Nullable(t.String()),

  address1: t.Nullable(t.String()),
  address2: t.Nullable(t.String()),
  address3: t.Nullable(t.String()),
  province: t.Nullable(t.String()),
  pincode: t.Nullable(t.String()),

  contact_number: t.Nullable(t.String()),
  contact_whatsapp: t.Nullable(t.String()),
  contact_email: t.Nullable(t.String()),

  online_platforms: t.Nullable(t.Array(t.String())),
  online_website_url: t.Nullable(t.String()),
  online_instagram_url: t.Nullable(t.String()),
  online_notes: t.Nullable(t.String()),

  offline_booking_methods: t.Nullable(t.Array(t.String())),

  consultation_fee_min: t.Nullable(t.Number()),
  consultation_fee_max: t.Nullable(t.Number()),
  consultation_charges: t.Nullable(t.String()),
  charges_notes: t.Nullable(t.String()),

  diagnosis_charges: t.Nullable(t.String()),
  diagnosis_notes: t.Nullable(t.String()),

  adhd_diagnosis_type: t.Nullable(t.String()),
  prescribes_stimulants: t.Nullable(t.Boolean()),
  accept_prev_diagnosis: t.Nullable(t.Boolean()),
  adhd_specialist: t.Nullable(t.Boolean()),

  profession_tags: t.Nullable(t.Array(t.String())),
  target_group_tags: t.Nullable(t.Array(t.String())),
  focus_area_tags: t.Nullable(t.Array(t.String())),
  modality_tags: t.Nullable(t.Array(t.String())),
  approach_tags: t.Nullable(t.Array(t.String())),

  average_rating: t.Nullable(t.Number()),
  review_count: t.Nullable(t.Number()),

  avatar_url: t.Nullable(t.String()),

  approved_status: t.String(),

  reviews: t.Array(ReviewSchema)

});


/* ============================================================================
 * RESPONSE SCHEMAS
 * ========================================================================== */


export const SearchExpertsResponseSchema = t.Object({
  success: t.Boolean(),
  
  data: t.Object({

    experts: t.Array(ExpertSchema),
    pagination: PaginationSchema
  })
});


export const ExpertResponseSchema = t.Object({
  success: t.Boolean(),
  data: ExpertSchema
});


export const FiltersResponseSchema = t.Object({
  success: t.Boolean(),
  data: t.Object({
    cities: t.Array(t.String()),
    professions: t.Array(
      t.Object({
        value: t.String(),
        label: t.String(),
      }),
    ),
    modes: t.Array(
      t.Object({
        value: t.String(),
        label: t.String(),
      }),
    ),
  }),
});


export const AddExpertResponseSchema = t.Object({
  success: t.Boolean(),
  message: t.String(),

  data: t.Object({
    id: t.String(),
    slug: t.String(),
  })
});


export const AddReviewResponseSchema = t.Object({
  success: t.Boolean(),
  message: t.String(), 
  data: t.Object({
    id: t.String(),
    review_code: t.String(),
  })
});



/* ============================================================================
 * TYPES
 * ========================================================================== */


export type SearchQuery = typeof SearchSchema.static;
export type AddExpertInput = typeof AddExpertSchema.static;
export type AddReviewInput = typeof AddReviewSchema.static;

export type ReviewRow = {
  id: string;
  review_code: string;

  professional_id: string;
  mhp_code: string;

  reviewer_id: string;
  reviewer_name: string;
  reviewer_city: string | null;
  reviewer_city_id: string | null;

  rating: number;

  review_text: string;

  is_self_promotion: boolean;

  created_at?: string;

  approved_status: string;
} 



export type ProfessionalRow = {
  id: string;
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
  city_id: string | null;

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

}