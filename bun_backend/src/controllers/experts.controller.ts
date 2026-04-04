import { supabase, supabaseAdmin } from "../db/supabase";
import { badRequest,  serverError } from "../utils/errors";
import type { AddExpertInput, SearchQuery } from "../models/expert.model";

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
  // generate slug from name + city
  const slug = `${body.name}-${body.city}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  // check if slug already exists
  const { data: existing } = await supabase
    .from("experts")
    .select("id")
    .eq("slug", slug)
    .single();

  if (existing)
    return badRequest("An expert with this name and city already exists!");

  const { data, error } = await supabaseAdmin
    .from("experts")
    .insert({
      name: body.name,
      slug,
      profession: body.profession,
      city: body.city,
      state: body.state,
      mode: body.mode,
      avatar_color: body.avatar_color ?? "#4d4af0",
      contact: body.contact,
      consultation: body.consultation,
      adhd_info: body.adhd_info,
      professional_info: body.professional_info,
      status: "pending",
      added_by: user.id,
    })
    .select()
    .single();

  if (error) return serverError(error.message);

  return {
    success: true,
    message: "Expert submitted successfully! It will be reviewed by our team.",
    data,
  };
}
