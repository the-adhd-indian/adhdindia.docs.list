import { t } from "elysia";

export const SearchSchema = t.Object({
  city: t.Optional(t.String()),
  profession: t.Optional(
    t.String({
      enum: ["psychiatrist", "therapist", "psychologist", "counselor"],
    }),
  ),
  mode: t.Optional(
    t.String({
      enum: ["online", "offline", "both"],
    }),
  ),
  page: t.Optional(t.Numeric({ minimum: 1, default: 1 })),
  limit: t.Optional(t.Numeric({ minimum: 1, maximum: 50, default: 10 })),
});

export const AddExpertSchema = t.Object({
  // Basic Info
  submitter_name: t.String({ minLength: 2 }),
  name: t.String({ minLength: 2 }),
  profession: t.String({
    enum: ["psychiatrist", "therapist", "psychologist", "counselor"],
  }),
  city: t.String({ minLength: 2 }),
  state: t.String({ minLength: 2 }),
  mode: t.String({ enum: ["online", "offline", "both"] }),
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

export type SearchQuery = typeof SearchSchema.static;
export type AddExpertInput = typeof AddExpertSchema.static;
export type AddReviewInput = typeof AddReviewSchema.static;
