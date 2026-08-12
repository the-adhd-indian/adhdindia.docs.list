// src/repositories/review.repository.ts

import { supabaseAdmin } from "@/lib/supabase/admin";

export async function getReviewByCode(reviewCode: string) {
  return supabaseAdmin
    .from("expert_reviews")
    .select("*")
    .eq("review_code", reviewCode)
    .single();
}

export async function getReviewsByExpert(
  mhpCode: string
) {
  return supabaseAdmin
    .from("expert_reviews")
    .select("*")
    .eq("mhp_code", mhpCode)
    .order("created_at", {
      ascending: false,
    });
}

export async function createReview(data: any) {
  return supabaseAdmin
    .from("expert_reviews")
    .insert(data)
    .select()
    .single();
}

export async function updateReview(
  reviewCode: string,
  updates: any
) {
  return supabaseAdmin
    .from("expert_reviews")
    .update(updates)
    .eq("review_code", reviewCode)
    .select()
    .single();
}

export async function deleteReview(
  reviewCode: string
) {
  return supabaseAdmin
    .from("expert_reviews")
    .delete()
    .eq("review_code", reviewCode);
}