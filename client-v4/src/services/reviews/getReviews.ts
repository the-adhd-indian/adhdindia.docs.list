// src/services/reviews/getReviews.ts

import * as ExpertRepository from "@/repositories/expert.repository";
import * as ReviewRepository from "@/repositories/review.repository";

export async function getReviews(
  expertCode: string
) {
  const {
    data: expert,
    error: expertError,
  } = await ExpertRepository.findExpertByCode(
    expertCode
  );

  if (expertError) {
    throw new Error(expertError.message);
  }

  if (!expert) {
    throw new Error("Expert not found.");
  }

  const {
    data: reviews,
    error: reviewError,
  } = await ReviewRepository.getReviewsByExpert(
    expert.mhp_code
  );

  if (reviewError) {
    throw new Error(reviewError.message);
  }

  return {
    success: true,
    data: reviews ?? [],
  };
}