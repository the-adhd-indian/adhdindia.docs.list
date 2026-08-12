// src/repositories/expert.repository.ts

import { supabaseAdmin } from "@/lib/supabase/admin";

type CityRow = {
  id: string;
  name: string;
  alias: string[] | null;
  is_active: boolean | null;
};

export type SearchExpertsQuery = {
  city?: string;
  profession?: string;
  mode?: string;
  page: number;
  limit: number;
};

async function getActiveCities(): Promise<CityRow[]> {
  const { data, error } = await supabaseAdmin
    .from("cities")
    .select("id, name, alias, is_active")
    .eq("is_active", true)
    .order("name", {
      ascending: true,
    });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as CityRow[];
}

function resolveCityIds(
  cities: CityRow[],
  input: string
): string[] {
  const query = input.trim().toLowerCase();

  const matchedIds = new Set<string>();

  for (const city of cities) {
    const cityName = city.name
      .trim()
      .toLowerCase();

    const matchesName =
      cityName === query ||
      cityName.includes(query) ||
      query.includes(cityName);

    const matchesAlias = (
      city.alias ?? []
    ).some((alias) => {
      const normalized = alias
        .trim()
        .toLowerCase();

      return (
        normalized === query ||
        normalized.includes(query) ||
        query.includes(normalized)
      );
    });

    if (matchesName || matchesAlias) {
      matchedIds.add(city.id);
    }
  }

  return [...matchedIds];
}

async function fetchApprovedReviews(
  mhpCodes: string[]
) {
  if (mhpCodes.length === 0) {
    return new Map<string, any[]>();
  }

  const {
    data,
    error,
  } = await supabaseAdmin
    .from("reviews")
    .select("*")
    .in("mhp_code", mhpCodes)
    .eq("approved_status", "approved")
    .order("created_at", {
      ascending: false,
    });

  if (error) {
    throw new Error(error.message);
  }

  const reviewsByMhpCode =
    new Map<string, any[]>();

  for (const review of data ?? []) {
    if (!review.mhp_code) {
      continue;
    }

    const existing =
      reviewsByMhpCode.get(
        review.mhp_code
      ) ?? [];

    existing.push(review);

    reviewsByMhpCode.set(
      review.mhp_code,
      existing
    );
  }

  return reviewsByMhpCode;
}

export async function findExpertByMhpCode(
  mhpCode: string
) {
  return supabaseAdmin
    .from("professionals")
    .select("*")
    .eq("mhp_code", mhpCode)
    .eq("approved_status", "approved")
    .maybeSingle();
}

/*
export async function findExpertBySlug(
  slug: string
) {
  return supabaseAdmin
    .from("professionals")
    .select("*")
    .eq("slug", slug)
    .eq("approved_status", "approved")
    .maybeSingle();
}
*/

export async function findExpertByCode(
  mhpCode: string
) {
  return findExpertByMhpCode(mhpCode);
}

export async function createExpert(
  data: Record<string, unknown>
) {
  return supabaseAdmin
    .from("professionals")
    .insert(data)
    .select()
    .single();
}

export async function searchExperts(
  query: SearchExpertsQuery
) {
  const from =
    (query.page - 1) * query.limit;

  const to =
    from + query.limit - 1;

  const profession =
    query.profession
      ?.trim()
      .toLowerCase();

  const mode =
    query.mode
      ?.trim()
      .toLowerCase();

  const city =
    query.city
      ?.trim()
      .toLowerCase();

  const useProfessionFilter =
    !!profession &&
    profession !== "any";

  const useModeFilter =
    !!mode &&
    mode !== "any";

  const useCityFilter =
    !!city &&
    city !== "any";

  /*
   * City is resolved through the cities table.
   *
   * This preserves the existing Bun behavior:
   *
   * city name
   *      ↓
   * city aliases
   *      ↓
   * city IDs
   *      ↓
   * professionals.city_id
   */
  let selectedCityIds: string[] = [];

  if (useCityFilter) {
    const cities =
      await getActiveCities();

    selectedCityIds =
      resolveCityIds(
        cities,
        city!
      );

    /*
     * A city was requested but couldn't
     * be resolved.
     *
     * Return no results rather than
     * accidentally returning every city.
     */
    if (selectedCityIds.length === 0) {
      return {
        data: {
          experts: [],
          pagination: {
            total: 0,
            page: query.page,
            limit: query.limit,
            totalPages: 0,
          },
        },
        error: null,
      };
    }
  }

  /*
   * Base expert query.
   *
   * Only approved professionals are
   * publicly searchable.
   */
  let dbQuery = supabaseAdmin
    .from("professionals")
    .select("*", {
      count: "exact",
    })
    .eq(
      "approved_status",
      "approved"
    );

  /*
   * Profession
   *
   * psychiatrist
   * therapist
   * coach
   */
  if (useProfessionFilter) {
    dbQuery = dbQuery.ilike(
      "profession",
      profession!
    );
  }

  /*
   * Mode is stored as text[].
   *
   * Example:
   *
   * ["online"]
   * ["offline"]
   * ["online", "offline"]
   */
  if (useModeFilter) {
    dbQuery = dbQuery.contains(
      "mode",
      [mode!]
    );
  }

  /*
   * City uses resolved city IDs.
   */
  if (useCityFilter) {
    dbQuery = dbQuery.in(
      "city_id",
      selectedCityIds
    );
  }

  const {
    data: professionals,
    error,
    count,
  } = await dbQuery.range(
    from,
    to
  );

  if (error) {
    return {
      data: null,
      error,
    };
  }

  const rows =
    professionals ?? [];

  /*
   * Fetch reviews for the experts
   * returned on this page.
   */
  const mhpCodes = rows
    .map(
      (professional) =>
        professional.mhp_code
    )
    .filter(Boolean);

  const reviewsByMhpCode =
    await fetchApprovedReviews(
      mhpCodes
    );

  /*
   * Attach reviews to every expert.
   *
   * IMPORTANT:
   * reviews is ALWAYS an array.
   */
  const experts =
    rows.map((professional) => ({
      ...professional,

      reviews:
        reviewsByMhpCode.get(
          professional.mhp_code
        ) ?? [],
    }));

  const total =
    count ?? 0;

  return {
    data: {
      experts,

      pagination: {
        total,
        page: query.page,
        limit: query.limit,
        totalPages:
          Math.ceil(
            total / query.limit
          ),
      },
    },

    error: null,
  };
}