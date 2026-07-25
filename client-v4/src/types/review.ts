export type Review = {
  review_code: string;
  mhp_code: string;

  reviewer_name: string;
  reviewer_city: string | null;

  rating: number;

  review_text: string;

  is_self_promotion: boolean;

  approved_status: string;

  created_at?: string;
}