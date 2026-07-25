import type { Professional } from "@/types";

export type Props = {
  results: Professional[];
  totalResults: number;
  currentPage: number;
  totalPages: number;
  hasSearched: boolean;
  isLoading: boolean;
  onPrevPage: () => void;
  onNextPage: () => void;
};