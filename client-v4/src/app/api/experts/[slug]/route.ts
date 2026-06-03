import { createClient } from "../../../../lib/superbase/server";
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: expert, error } = await supabase
    .from("experts")
    .select("*")
    .eq("slug", slug)
    .eq("status", "approved")
    .single();

  if (error || !expert) {
    return NextResponse.json(
      { success: false, message: "Expert not found!" },
      { status: 404 }
    );
  }

  const { data: reviews } = await supabase
    .from("expert_reviews")
    .select("id, username, rating, review, city, created_at")
    .eq("expert_id", expert.id)
    .eq("status", "approved")
    .order("created_at", { ascending: false });

  return NextResponse.json({
    success: true,
    data: { ...expert, reviews: reviews ?? [] },
  });
}