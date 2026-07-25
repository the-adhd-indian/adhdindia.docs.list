import { createClient } from "../../../../../lib/superbase/server";
import { createClient as createAdminClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

const supabaseAdmin = createAdminClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  // must be logged in (uses the user's cookie session)
  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json(
      { success: false, message: "Please login to add a review!" },
      { status: 401 }
    );
  }

  // resolve the professional from the slug in the URL (anon read is fine here)
  const { data: professional } = await supabase
    .from("professionals")
    .select("id, mhp_code")
    .eq("slug", slug)
    .eq("approved_status", "approved")
    .single();

  if (!professional) {
    return NextResponse.json(
      { success: false, message: "Professional not found!" },
      { status: 404 }
    );
  }

  const { username, rating, review, city } = await request.json();

  // basic validation
  const numericRating = Number(rating);
  if (!numericRating || numericRating < 1 || numericRating > 5) {
    return NextResponse.json(
      { success: false, message: "Please provide a rating between 1 and 5." },
      { status: 400 }
    );
  }
  if (!review || String(review).trim().length < 10) {
    return NextResponse.json(
      { success: false, message: "Review must be at least 10 characters." },
      { status: 400 }
    );
  }

  const { data, error } = await supabaseAdmin
    .from("reviews")
    .insert({
      review_code: `R${Date.now().toString(36).toUpperCase()}`.slice(0, 10),
      professional_id: professional.id,
      mhp_code: professional.mhp_code,
      reviewer_id: user.id,
      reviewer_name: username,
      reviewer_city: city?.trim() ? city.trim() : null,
      rating: numericRating,
      review_text: String(review).trim(),
      approved_status: "pending",
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }

  return NextResponse.json({
    success: true,
    message: "Review submitted! It will appear after approval.",
    data,
  });
}
