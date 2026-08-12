// src/services/experts/getFilters.ts

import { supabaseAdmin } from "@/lib/supabase/admin";

export async function getFilters() {
  const { data, error } = await supabaseAdmin
    .from("professionals")
    .select("city")
    .eq("approved_status", "approved")
    .not("city", "is", null)
    .order("city", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  const seen = new Set<string>();
  const cityOptions: string[] = [];

  for (const row of data ?? []) {
    const city = row.city?.trim();

    if (!city) {
      continue;
    }

    const normalized = city.toLowerCase();

    if (seen.has(normalized)) {
      continue;
    }

    seen.add(normalized);
    cityOptions.push(city);
  }

  return {
    success: true,

    data: {
      cities: ["any", ...cityOptions],

      professions: [
        {
          value: "any",
          label: "Any",
        },
        {
          value: "psychiatrist",
          label: "Psychiatrist",
        },
        {
          value: "therapist",
          label: "Therapist",
        },
        {
          value: "coach",
          label: "Coach",
        },
      ],

      modes: [
        {
          value: "any",
          label: "Any",
        },
        {
          value: "online",
          label: "Online",
        },
        {
          value: "offline",
          label: "Offline",
        },
      ],
    },
  };
}