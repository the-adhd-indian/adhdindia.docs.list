import { createClient } from "../../../../lib/superbase/server";
import { NextResponse } from "next/server";
import type { Professional, Review } from "@/types";

type ProfessionalRow = Omit<Professional, "reviews">;

const PAGE_SIZE = 10;

// values the filter dropdowns send when the user hasn't narrowed down
const isUnset = (value: string | null) =>
  !value || value.trim() === "" || value.trim().toLowerCase() === "any";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const city = searchParams.get("city");
  const profession = searchParams.get("profession");
  const mode = searchParams.get("mode");
  const page = Math.max(1, Number(searchParams.get("page") ?? 1));
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  const supabase = await createClient();

  let query = supabase
    .from("professionals")
    .select("*", { count: "exact" })
    .eq("approved_status", "approved");

  if (!isUnset(city)) query = query.eq("city", city!.trim());
  if (!isUnset(profession)) query = query.ilike("profession", profession!.trim());
  if (!isUnset(mode)) {
    // mode is a text[]; dropdown sends "online"/"offline" but the DB stores
    // capitalized values ("Offline"). Array `contains` is case-sensitive, so
    // match against the likely casings with `overlaps` (arrays share any element).
    const m = mode!.trim().toLowerCase();
    const variants = [m, m.charAt(0).toUpperCase() + m.slice(1), m.toUpperCase()];
    query = query.overlaps("mode", variants);
  }

  const { data: professionals, error, count } = await query
    .order("average_rating", { ascending: false, nullsFirst: false })
    .range(from, to);

  if (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }

  const rows = (professionals ?? []) as ProfessionalRow[];

  // attach approved reviews so the cards can render (GoodMatches reads expert.reviews)
  const mhpCodes = rows.map((p) => p.mhp_code);
  const reviewsByMhpCode = new Map<string, Review[]>();

  if (mhpCodes.length > 0) {
    const { data: reviews } = await supabase
      .from("reviews")
      .select("*")
      .in("mhp_code", mhpCodes)
      .eq("approved_status", "approved")
      .order("created_at", { ascending: false });

    for (const review of (reviews ?? []) as Review[]) {
      const list = reviewsByMhpCode.get(review.mhp_code) ?? [];
      list.push(review);
      reviewsByMhpCode.set(review.mhp_code, list);
    }
  }

  const experts: Professional[] = rows.map((p) => ({
    ...p,
    reviews: reviewsByMhpCode.get(p.mhp_code) ?? [],
  }));

  return NextResponse.json({
    success: true,
    data: {
      experts,
      pagination: {
        total: count ?? 0,
        page,
        limit: PAGE_SIZE,
        totalPages: Math.ceil((count ?? 0) / PAGE_SIZE),
      },
    },
  });
}
