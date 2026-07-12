import { createClient } from "../../../../lib/superbase/server";
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: expert, error } = await supabase
    .from("professionals")
    .select("*")
    .eq("slug", slug)
    .eq("approved_status", "approved")
    .single();

  if (error || !expert) {
    return NextResponse.json(
      { success: false, message: "Expert not found!" },
      { status: 404 }
    );
  }

  const { data: reviews } = await supabase
    .from("reviews")
    .select("*")
    .eq("mhp_code", expert.mhp_code)
    .eq("approved_status", "approved")
    .order("created_at", { ascending: false });

  return NextResponse.json({
    success: true,
    data: { ...expert, reviews: reviews ?? [] },
  });
}