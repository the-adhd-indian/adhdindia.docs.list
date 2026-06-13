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
  const supabase = await createClient();

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return NextResponse.json(
      { success: false, message: "Please login to add a review!" },
      { status: 401 }
    );
  }

  // slug here is actually the expert ID passed from frontend
  const { data: expert } = await supabase
    .from("experts")
    .select("id")
    .eq("id", slug)
    .eq("status", "approved")
    .single();

  if (!expert) {
    return NextResponse.json(
      { success: false, message: "Expert not found!" },
      { status: 404 }
    );
  }

  const { username, rating, review, city } = await request.json();

  const { data, error } = await supabaseAdmin
    .from("expert_reviews")
    .insert({
      expert_id: slug,
      user_id: user.id,
      username,
      rating,
      review,
      city: city ?? null,
      status: "pending",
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