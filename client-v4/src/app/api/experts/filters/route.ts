import { createClient } from "../../../../lib/superbase/server";
import { NextResponse } from "next/server";

export async function GET() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("experts")
    .select("city")
    .eq("status", "approved");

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
  });
}