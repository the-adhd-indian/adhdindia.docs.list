import { supabaseAdmin } from "../db/supabase";
import { badRequest, notFound, serverError } from "../utils/errors";
import { generateCode } from "../utils/helpers";
import type {
  AddExpertInput,
  SearchQuery,
  AddReviewInput,
  ProfessionalRow,
  ReviewRow,
} from "../models/expert.model";

type CityRow = {
  id: string;
  name: string;
  alias: string[] | null;
  is_active: boolean | null;
};


function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}



async function getActiveCities() {
  const { data, error } = await supabaseAdmin
    .from("cities")
    .select("id, name, alias, is_active")
    .eq("is_active", true)
    .order("name", { ascending: true });

  if (error) throw new Error(error.message);

  return (data ?? []) as CityRow[];
}

async function getProfessionalCityOptions() {
  const { data, error } = await supabaseAdmin
    .from("professionals")
    .select("city")
    .eq("approved_status", "approved")
    .not("city", "is", null)
    .order("city", { ascending: true });

  if (error) throw new Error(error.message);

  const seen = new Set<string>();
  const options: string[] = [];

  for (const row of (data ?? []) as Array<{ city: string | null }>) {
    const city = row.city?.trim();
    if (!city) continue;

    const normalized = city.toLowerCase();
    if (seen.has(normalized)) continue;

    seen.add(normalized);
    options.push(city);
  }

  return options;
}

function resolveCityIds(
  cities: CityRow[],
  input: string,
): string[] {

  const query = input.trim().toLowerCase();
  const matchedIDs = new Set<string>();

  for (const city of cities) {
    const cityName = city.name.trim().toLowerCase();

    const matchesName =
      cityName === query ||
      cityName.includes(query) ||
      query.includes(cityName);

    const matchesAlias = (city.alias ?? []).some((alias) => {
      const normalized = alias.trim().toLowerCase();
      return (
        normalized === query ||
        normalized.includes(query) ||
        query.includes(normalized)
      );
    });

    if (matchesName || matchesAlias) {
      matchedIDs.add(city.id);
    }
  }
  return [...matchedIDs];
}


  async function fetchApprovedReviews(mhpCodes: string[]) {
    if (mhpCodes.length === 0) {
      return new Map<string, ReviewRow[]>();
    }

    const { data, error } = await supabaseAdmin
      .from("reviews")
      .select("*")
      .in("mhp_code", mhpCodes)
      .eq("approved_status", "approved")
      .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);

    const reviewsByMhpCode = new Map<string, ReviewRow[]>();

    for (const review of (data ?? []) as ReviewRow[]) {
      if (!review.mhp_code) continue;

      const list = reviewsByMhpCode.get(review.mhp_code) ?? [];
      list.push(review);
      reviewsByMhpCode.set(review.mhp_code, list);
    }

    return reviewsByMhpCode;
  }

  function mapProfessional(row: ProfessionalRow, reviews: ReviewRow[] = []) {

    return {
      mhp_code: row.mhp_code,

      prefix: row.prefix,
      first_name: row.first_name,
      middle_name: row.middle_name,
      last_name: row.last_name,
      full_name: row.full_name ?? [row.first_name, row.middle_name, row.last_name].filter(Boolean).join(" "),

      slug: row.slug ?? slugify(`${row.full_name}-${row.city ?? row.mhp_code}`),

      mode: row.mode,
      profession: row.profession,
      city: row.city,

      address1: row.address1 ?? undefined,
      address2: row.address2 ?? undefined,
      address3: row.address3 ?? undefined,
      pincode: row.pincode ?? undefined,
      province: row.province ?? undefined,

      contact_number: row.contact_number ?? undefined,
      contact_whatsapp: row.contact_whatsapp ?? undefined,
      contact_email: row.contact_email ?? undefined,

      online_website_url: row.online_website_url ?? undefined,
      online_platforms: row.online_platforms ?? undefined,
      online_instagram_url: row.online_instagram_url ?? undefined,

      offline_booking_methods: row.offline_booking_methods ?? undefined,

      consultation_fee_min: row.consultation_fee_min ?? undefined,
      consultation_fee_max: row.consultation_fee_max ?? undefined,
      consultation_charges: row.consultation_charges ?? undefined,
      charges_notes: row.charges_notes ?? undefined,

      diagnosis_charges: row.diagnosis_charges ?? undefined,
      diagnosis_notes: row.diagnosis_notes ?? undefined,

      adhd_diagnosis_type: row.adhd_diagnosis_type ?? undefined,
      prescribes_stimulants: row.prescribes_stimulants ?? undefined,
      accept_prev_diagnosis: row.accept_prev_diagnosis ?? undefined,
      adhd_specialist: row.adhd_specialist ?? undefined,

      profession_tags: row.profession_tags ?? undefined,
      target_group_tags: row.target_group_tags ?? undefined,
      focus_area_tags: row.focus_area_tags ?? undefined,
      modality_tags: row.modality_tags ?? undefined,
      approach_tags: row.approach_tags ?? undefined,

      average_rating: row.average_rating ?? 0,
      review_count: row.review_count ?? 0,
      avatar_url: row.avatar_url ?? "#4d4af0",

      reviews: reviews.map((review) => ({
        review_code: review.review_code,
        mhp_code: review.mhp_code,

        reviewer_name: review.reviewer_name,
        reviewer_city: review.reviewer_city ?? undefined,
        

        rating: review.rating,
        review_text: review.review_text,

        is_self_promotion: review.is_self_promotion ?? false,
        
        created_at: review.created_at ?? undefined,

        approved_status: review.approved_status,
      })),
    };
  }

  export async function getFilters() {
    const cityOptions = await getProfessionalCityOptions();

    return {
      success: true,
      data: {
        cities: ["any", ...cityOptions],
        professions: [
          { value: "any", label: "Any" },
          { value: "psychiatrist", label: "Psychiatrist" },
          { value: "therapist", label: "Therapist" },
          { value: "coach", label: "Coach" },
        ],
        modes: [
          { value: "any", label: "Any" },
          { value: "online", label: "Online" },
          { value: "offline", label: "Offline" },
        ],
      },
    };
  }

  export async function searchExperts({ query }: { query: SearchQuery }) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    const profession = query.profession?.trim().toLowerCase();
    const mode = query.mode?.trim().toLowerCase();
    const city = query.city?.trim().toLowerCase();

    const useProfessionFilter =
      profession !== null && profession !== "any";
    const useModeFilter =
      mode !== null && mode !== "any";
    const useCityFilter =
      city !== null && city !== "any";

    const cities = await getActiveCities();

    const selectedCityIds = useCityFilter ? resolveCityIds(cities, city!) : [];

    if (useCityFilter && selectedCityIds.length === 0) {
      return {
        success: true,
        data: {
          experts: [],
          pagination: {
            total: 0,
            page,
            limit,
            totalPages: 0,
          },
        },
      };
    }

    let dbQuery = supabaseAdmin
      .from("professionals")
      .select("*", { count: "exact" })
      .eq("approved_status", "approved");

    if (useProfessionFilter) {
      dbQuery = dbQuery.ilike("profession", profession!);
    }

    if (useModeFilter) {
      dbQuery = dbQuery.contains("mode", [mode!]);
    }

    if (useCityFilter) {
      dbQuery = dbQuery.in("city_id", selectedCityIds);
    }

    const { data, error, count } = await dbQuery.range(from, to);

    if (error) return serverError(error.message);

    const professionals = (data ?? []) as ProfessionalRow[];
    const reviewsByMhpCode = await fetchApprovedReviews(professionals.map((professional) => professional.mhp_code));

    return {
      success: true,
      data: {
        experts: professionals.map((professional) => mapProfessional(professional, reviewsByMhpCode.get(professional.mhp_code) ?? [])),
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
    const cities = await getActiveCities();
    const resolvedCityIds = resolveCityIds(cities, body.city);
    const cityId = resolvedCityIds[0] ?? null;

    const fullName = body.name.trim();
    const slug = `${fullName}-${body.city}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const mhpCode = await generateCode("MHP", "expert_code_seq");
    const nameParts = fullName.split(/\s+/).filter(Boolean);

    const { data: existing } = await supabaseAdmin
      .from("professionals")
      .select("id")
      .eq("slug", slug)
      .single();

    if (existing)
      return badRequest("An expert with this name and city already exists!");

    const { data: expert, error: expertError } = await supabaseAdmin
      .from("professionals")
      .insert({
        mhp_code: mhpCode,
        prefix: fullName.toLowerCase().startsWith("dr.") ? "Dr." : null,
        first_name: nameParts[0] ?? fullName,
        middle_name: nameParts.length > 2 ? nameParts.slice(1, -1).join(" ") : null,
        last_name: nameParts.length > 1 ? nameParts[nameParts.length - 1] : nameParts[0] ?? fullName,
        slug,
        profession: body.profession,
        mode: [body.mode],
        city_id: cityId,
        city: body.city,
        address_city: body.city,
        province: body.state,
        added_by: user.email ?? user.id,
        added_by_id: user.id,
        consultation_charges: body.consultation?.fee
          ? Number(String(body.consultation.fee).match(/\d+(?:\.\d+)?/)?.[0] ?? NaN)
          : null,
        charges_notes: body.consultation?.fee ?? null,
        diagnosis_charges: body.adhd_info?.diagnosis_type === "standardised"
          ? Number(String(body.consultation?.diagnosis_fee ?? "").match(/\d+(?:\.\d+)?/)?.[0] ?? NaN)
          : null,
        diagnosis_notes: body.adhd_info?.diagnosis_notes ?? null,
        adhd_diagnosis_type: body.adhd_info?.diagnosis_type ?? null,
        prescribes_stimulants: body.adhd_info?.stimulants_type ?? null,
        accept_prev_diagnosis: body.adhd_info?.prev_diagnosis_type ?? null,
        adhd_specialist: body.adhd_info?.is_adult_specialist ?? null,
        contact_number: body.contact?.phone ?? null,
        contact_whatsapp: body.contact?.whatsapp ?? null,
        contact_email: body.contact?.email ?? null,
        online_platforms: body.contact?.platform ? [body.contact.platform] : null,
        online_website_url: body.contact?.website ?? null,
        online_instagram_url: null,
        online_notes: body.consultation?.online_notes ?? null,
        offline_booking_methods: null,
        average_rating: 0,
        review_count: 0,
        approved_status: "pending",
        target_group_tags: body.professional_info?.target_groups ?? null,
        focus_area_tags: body.professional_info?.focus_areas ?? null,
        modality_tags: body.professional_info?.modality ?? null,
        approach_tags: body.professional_info?.approach ?? null,
        avatar_url: body.avatar_color ?? null,
      })
      .select()
      .single();

    if (expertError) return serverError(expertError.message);

    // insert first review
    const { error: reviewError } = await supabaseAdmin.from("reviews").insert({
      review_code: `R${Date.now().toString(36).toUpperCase()}`.slice(0, 10),
      professional_id: expert.id,
      mhp_code: expert.mhp_code,
      reviewer_id: user.id,
      reviewer_name: body.submitter_name,
      reviewer_city: body.city,
      reviewer_city_id: cityId,
      rating: 5,
      review_text: body.experience,
      approved_status: "pending",
      approved_by: null,
      approved_by_id: null,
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
    const { data: expert, error } = await supabaseAdmin
      .from("professionals")
      .select("*")
      .eq("slug", params.slug)
      .eq("approved_status", "approved")
      .single();

    if (error || !expert) return notFound("Expert not found!");

    const reviewsByMhpCode = await fetchApprovedReviews([expert.mhp_code]);
    const reviews = reviewsByMhpCode.get(expert.mhp_code) ?? [];

    return {
      success: true,
      data: {
        ...mapProfessional(expert as ProfessionalRow, reviews),
      },
    };
  }

  export async function addReview({
    params,
    body,
    user,
  }: {
    params: { expert_code: string };
    body: AddReviewInput;
    user: any;
  }) {
    // check expert exists
    const { data: expert } = await supabaseAdmin
      .from("professionals")
      .select("id, mhp_code")
      .eq("mhp_code", params.expert_code)
      .eq("approved_status", "approved")
      .single();

    if (!expert) return notFound("Expert not found!");

    const { data, error } = await supabaseAdmin
      .from("reviews")
      .insert({
        review_code: generateCode("RVW", "review_code_seq"),
        professional_id: expert.id,
        mhp_code: params.expert_code,
        reviewer_id: user.id,
        reviewer_name: body.username,
        rating: body.rating,
        review_text: body.review,
        reviewer_city: body.city ?? null,
        approved_status: "pending",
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
