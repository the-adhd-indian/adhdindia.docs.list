// src/services/experts/searchExperts.ts

import * as ExpertRepository
  from "@/repositories/expert.repository";

export type SearchExpertsInput = {
  city?: string | null;
  profession?: string | null;
  mode?: string | null;
  page?: number;
  limit?: number;
};

export async function searchExperts(
  filters: SearchExpertsInput
) {
  const page = Math.max(
    1,
    Number(filters.page ?? 1)
  );

  const limit = Math.min(
    50,
    Math.max(
      1,
      Number(filters.limit ?? 10)
    )
  );

  const normalizedFilters = {
    city:
      normalizeFilter(filters.city),

    profession:
      normalizeFilter(
        filters.profession
      ),

    mode:
      normalizeFilter(filters.mode),

    page,
    limit,
  };

  const {
    data,
    error,
  } =
    await ExpertRepository.searchExperts(
      normalizedFilters
    );

  if (error) {
    throw new Error(
      error.message
    );
  }

  return {
    success: true,
    data,
  };
}

function normalizeFilter(
  value?: string | null
): string | undefined {
  if (!value) {
    return undefined;
  }

  const normalized =
    value
      .trim()
      .toLowerCase();

  if (
    !normalized ||
    normalized === "any"
  ) {
    return undefined;
  }

  return normalized;
}