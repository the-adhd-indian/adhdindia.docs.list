import { createClient } from "../../../../lib/superbase/server";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const city = searchParams.get("city");
  const profession = searchParams.get("profession");
  const mode = searchParams.get("mode");
  const page = Number(searchParams.get("page") ?? 1);
  const limit = 10;
  const from = (page - 1) * limit;
  const to = from + limit - 1;

  const supabase = await createClient();

  let query = supabase
    .from("experts")
    .select(
      "id, name, slug, profession, city, state, mode, review_count, avatar_color, contact",
      { count: "exact" }
    )
    .eq("status", "approved");

  if (city) query = query.eq("city", city);
  if (profession) query = query.eq("profession", profession);
  if (mode) query = query.or(`mode.eq.${mode},mode.eq.both`);

  query = query.range(from, to);

  const { data, error, count } = await query;

  if (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }

  return NextResponse.json({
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
  });
}