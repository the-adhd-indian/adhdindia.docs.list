// src/services/reviews/createReview.ts

import * as ExpertRepository from "@/repositories/expert.repository";
import * as ReviewRepository from "@/repositories/review.repository";

import { requirePermission } from "@/lib/auth/requirePermission";
import { Permissions } from "@/constants/permissions";

import { generateCode } from "@/utils/helpers";

type CreateReviewInput = {
  username: string;
  rating: number;
  review: string;
  city?: string;
};

export async function createReview(
  expertCode: string,
  body: CreateReviewInput
) {
  const user = await requirePermission(
    Permissions.REVIEW_SUBMIT
  );

  const rating = Number(body.rating);

  if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
    throw new Error(
      "Please provide a rating between 1 and 5."
    );
  }

  const reviewText = String(body.review ?? "").trim();

  if (reviewText.length < 10) {
    throw new Error(
      "Review must be at least 10 characters."
    );
  }

  const username = String(body.username ?? "").trim();

  if (username.length < 2) {
    throw new Error(
      "Username must be at least 2 characters."
    );
  }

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

  if (expert.approved_status !== "approved") {
    throw new Error("Expert not found.");
  }

  const reviewCode = await generateCode(
    "RVW",
    "review_code_seq"
  );

  const { data, error } =
    await ReviewRepository.createReview({
      review_code: reviewCode,
      professional_id: expert.id,
      mhp_code: expert.mhp_code,
      reviewer_id: user.id,
      reviewer_name: username,
      reviewer_city:
        body.city?.trim() || null,
      rating,
      review_text: reviewText,
      approved_status: "pending",
    });

  if (error) {
    throw new Error(error.message);
  }

  return {
    success: true,
    message:
      "Review submitted! It will appear after approval.",
    data,
  };
}