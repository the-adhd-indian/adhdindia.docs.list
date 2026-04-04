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
  name: t.String({ minLength: 2 }),
  profession: t.String({
    enum: ["psychiatrist", "therapist", "psychologist", "counselor"],
  }),
  city: t.String({ minLength: 2 }),
  state: t.String({ minLength: 2 }),
  mode: t.String({ enum: ["online", "offline", "both"] }),
  avatar_color: t.Optional(t.String()),
  contact: t.Object({
    phone: t.Optional(t.String()),
    email: t.Optional(t.String()),
    whatsapp: t.Optional(t.String()),
    website: t.Optional(t.String()),
    address: t.Optional(t.String()),
  }),
  consultation: t.Object({
    fee: t.Optional(t.Number()),
    online_platforms: t.Optional(t.Array(t.String())),
    online_notes: t.Optional(t.String()),
    inperson_notes: t.Optional(t.String()),
  }),
  adhd_info: t.Object({
    diagnoses_adhd: t.Optional(t.Boolean()),
    prescribes_stimulants: t.Optional(t.Boolean()),
    accepts_prev_diagnosis: t.Optional(t.Boolean()),
    is_specialist: t.Optional(t.Boolean()),
    diagnosis_fee: t.Optional(t.Number()),
    diagnosis_notes: t.Optional(t.String()),
  }),
  professional_info: t.Object({
    target_groups: t.Optional(t.Array(t.String())),
    focus_areas: t.Optional(t.Array(t.String())),
    modality: t.Optional(t.Array(t.String())),
    approach: t.Optional(t.Array(t.String())),
  }),
});

export type SearchQuery = typeof SearchSchema.static;
export type AddExpertInput = typeof AddExpertSchema.static;