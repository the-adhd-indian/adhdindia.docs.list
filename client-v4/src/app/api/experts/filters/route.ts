import { createClient } from "../../../../lib/superbase/server";
import { NextResponse } from "next/server";

export async function GET() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("professionals")
    .select("city")
    .eq("approved_status", "approved");

  if (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }

  const cities = [...new Set(data.map((e: any) => e.city))].sort();

  return NextResponse.json({
    success: true,
    data: {
      cities,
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
  });
}