import { createClient } from "../../../../lib/superbase/server";
import { createClient as createAdminClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

const supabaseAdmin = createAdminClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: Request) {
  const supabase = await createClient();

  // check if user is logged in
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json(
      { success: false, message: "Please login to submit an expert!" },
      { status: 401 }
    );
  }

  const body = await request.json();

  // generate slug
  const slug = `${body.name}-${body.city}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  // check duplicate
  const { data: existing } = await supabaseAdmin
    .from("experts")
    .select("id")
    .eq("slug", slug)
    .single();

  if (existing) {
    return NextResponse.json(
      { success: false, message: "An expert with this name and city already exists!" },
      { status: 400 }
    );
  }

  // insert expert
  const { data: expert, error: expertError } = await supabaseAdmin
    .from("experts")
    .insert({
      name: body.name,
      slug,
      profession: body.profession,
      city: body.city,
      state: body.state,
      mode: body.mode,
      avatar_color: body.avatar_color ?? "#8370FE",
      status: "pending",
      added_by: user.id,
      diagnosis_type: body.adhd_info?.diagnosis_type ?? "unknown",
      stimulants_type: body.adhd_info?.stimulants_type ?? "unknown",
      prev_diagnosis_type: body.adhd_info?.prev_diagnosis_type ?? "unknown",
      is_adult_specialist: body.adhd_info?.is_adult_specialist ?? "unknown",
      contact: body.contact,
      consultation: body.consultation,
      adhd_info: body.adhd_info,
      professional_info: body.professional_info,
      seo: {},
    })
    .select()
    .single();

  if (expertError) {
    return NextResponse.json(
      { success: false, message: expertError.message },
      { status: 500 }
    );
  }

  // insert first review
  if (body.experience) {
    await supabaseAdmin
      .from("expert_reviews")
      .insert({
        expert_id: expert.id,
        user_id: user.id,
        username: body.submitter_name,
        rating: 5,
        review: body.experience,
        city: body.city,
        status: "pending",
      });
  }

  return NextResponse.json({
    success: true,
    message: "Expert submitted! It will be reviewed by our team.",
    data: { id: expert.id, slug: expert.slug },
  });
}