// src/services/experts/getExpert.ts

import * as ExpertRepository from "@/repositories/expert.repository";
import * as ReviewRepository from "@/repositories/review.repository";

export async function getExpert(mhp_code: string) {
  const { data: expert, error } =
    await ExpertRepository.findExpertByMhpCode(mhp_code);

  if (error) {
    throw new Error(error.message);
  }

  if (!expert) {
    throw new Error("Expert not found.");
  }

  const { data: reviews } =
    await ReviewRepository.getReviewsByExpert(
      expert.mhp_code
    );

  return {
    success: true,
    expert: {
      ...expert,
      reviews: reviews ?? [],
    },
  };
}