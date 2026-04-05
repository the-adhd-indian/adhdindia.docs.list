import { supabase, supabaseAdmin } from "../db/supabase";
import { badRequest, notFound, serverError } from "../utils/errors";
import type {
  AddExpertInput,
  SearchQuery,
  AddReviewInput,
} from "../models/expert.model";

export async function getFilters() {
  const { data, error } = await supabase
    .from("experts")
    .select("city")
    .eq("status", "approved");

  if (error) return serverError(error.message);

  // get unique cities
  const cities = [...new Set(data.map((e) => e.city))].sort();

  return {
    success: true,
    data: {
      cities,
      professions: [
        { value: "psychiatrist", label: "Psychiatrist" },
        { value: "therapist", label: "Therapist" },
        { value: "psychologist", label: "Psychologist" },
        { value: "counselor", label: "Counselor" },
      ],
      modes: [
        { value: "online", label: "Online" },
        { value: "offline", label: "Offline" },
        { value: "both", label: "Both" },
      ],
    },
  };
}

export async function searchExperts({ query }: { query: SearchQuery }) {
  const page = query.page ?? 1;
  const limit = query.limit ?? 10;
  const from = (page - 1) * limit;
  const to = from + limit - 1;

  let dbQuery = supabase
    .from("experts")
    .select(
      "id, name, slug, profession, city, state, mode, review_count, avatar_color, contact",
      { count: "exact" },
    )
    .eq("status", "approved");

  // apply filters only if provided
  if (query.city) dbQuery = dbQuery.eq("city", query.city);
  if (query.profession) dbQuery = dbQuery.eq("profession", query.profession);
  if (query.mode) {
    dbQuery = dbQuery.or(`mode.eq.${query.mode},mode.eq.both`);
  }

  // pagination
  dbQuery = dbQuery.range(from, to);

  const { data, error, count } = await dbQuery;

  if (error) return serverError(error.message);

  return {
    success: true,
    data: {
      experts: data,
      pagination: {
        total: count ?? 0,
        page,
        limit,
        totalPages: Math.ceil((count ?? 0) / limit),
      },
    },
  };
}

export async function addExpert({
  body,
  user,
}: {
  body: AddExpertInput;
  user: any;
}) {
  const slug = `${body.name}-${body.city}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const { data: existing } = await supabase
    .from("experts")
    .select("id")
    .eq("slug", slug)
    .single();

  if (existing)
    return badRequest("An expert with this name and city already exists!");

  const { data: expert, error: expertError } = await supabaseAdmin
    .from("experts")
    .insert({
      name: body.name,
      slug,
      profession: body.profession,
      city: body.city,
      state: body.state,
      mode: body.mode,
      avatar_color: body.avatar_color ?? "#4d4af0",
      status: "pending",
      added_by: user.id,

      // new columns
      diagnosis_type: body.adhd_info.diagnosis_type ?? "unknown",
      stimulants_type: body.adhd_info.stimulants_type ?? "unknown",
      prev_diagnosis_type: body.adhd_info.prev_diagnosis_type ?? "unknown",
      is_adult_specialist: body.adhd_info.is_adult_specialist ?? "unknown",

      // JSONB fields
      contact: body.contact,
      consultation: body.consultation,
      adhd_info: body.adhd_info,
      professional_info: body.professional_info,
      seo: {},
    })
    .select()
    .single();

  if (expertError) return serverError(expertError.message);

  // insert first review
  const { error: reviewError } = await supabase.from("expert_reviews").insert({
    expert_id: expert.id,
    user_id: user.id,
    username: body.submitter_name,
    rating: 5,
    review: body.experience,
    city: body.city,
    status: "pending",
  });

  if (reviewError) console.error("Review insert failed:", reviewError.message);

  return {
    success: true,
    message: "Expert submitted! It will be reviewed by our team.",
    data: { id: expert.id, slug: expert.slug },
  };
}

export async function getExpertBySlug({
  params,
}: {
  params: { slug: string };
}) {
  const { data: expert, error } = await supabase
    .from("experts")
    .select("*")
    .eq("slug", params.slug)
    .eq("status", "approved")
    .single();

  if (error || !expert) return notFound("Expert not found!");

  const { data: reviews } = await supabase
    .from("expert_reviews")
    .select("id, username, rating, review, city, created_at")
    .eq("expert_id", expert.id)
    .eq("status", "approved")
    .order("created_at", { ascending: false });

  return {
    success: true,
    data: {
      ...expert,
      reviews: reviews ?? [],
    },
  };
}

export async function addReview({
  params,
  body,
  user,
}: {
  params: { id: string };
  body: AddReviewInput;
  user: any;
}) {
  // check expert exists
  const { data: expert } = await supabase
    .from("experts")
    .select("id")
    .eq("id", params.id)
    .eq("status", "approved")
    .single();

  if (!expert) return notFound("Expert not found!");

  const { data, error } = await supabaseAdmin
    .from("expert_reviews")
    .insert({
      expert_id: params.id,
      user_id: user.id,
      username: body.username,
      rating: body.rating,
      review: body.review,
      city: body.city ?? null,
      status: "pending",
    })
    .select()
    .single();

  if (error) return serverError(error.message);

  return {
    success: true,
    message: "Review submitted! It will appear after approval.",
    data,
  };
}
