import Link from "next/link";
import Image from "next/image";

type Review = {
  review_code: string;
  mhp_code: string;

  reviewer_name: string;
  reviewer_city: string | null;

  rating: number;

  review_text: string;

  is_self_promotion: boolean;

  approved_status: string;
}

type Professional = {
  mhp_code: string;

  prefix: string | null;
  first_name: string;
  middle_name: string | null;
  last_name: string;
  full_name: string;

  slug: string;

  profession: string;

  mode: string[];

  city: string | null;

  address1: string | null;
  address2: string | null;
  address3: string | null;
  province: string | null;
  pincode: string | null;

  contact_number: number | null;
  contact_whatsapp: number | null;
  contact_email: string | null; 

  online_platforms: string[] | null;
  online_website_url: string | null;
  online_instagram_url: string | null;
  online_notes: string | null;

  offline_booking_methods: string[] | null;

  consultation_fee_min: number | null;
  consultation_fee_max: number | null;
  consultation_charges: number | null;
  charges_notes: string | null;

  diagnosis_charges: number | null;
  diagnosis_notes: string | null;

  adhd_diagnosis_type: string | null;
  prescribes_stimulants: string | null;
  accept_prev_diagnosis: string | null;
  adhd_specialist: string | null;

  profession_tags: string[] | null;
  target_group_tags: string[] | null;
  focus_area_tags: string[] | null;
  modality_tags: string[] | null;
  approach_tags: string[] | null;

  average_rating: number | null;
  review_count: number | null;

  avatar_url: string | null;

  approved_status: string;

  reviews: Review[];
};

type Props = {
  results: Professional[];
  totalResults: number;
  currentPage: number;
  totalPages: number;
  hasSearched: boolean;
  isLoading: boolean;
  onPrevPage: () => void;
  onNextPage: () => void;
};

export default function GoodMatches({
  results,
  totalResults,
  currentPage,
  totalPages,
  hasSearched,
  isLoading,
  onPrevPage,
  onNextPage,
}: Props) {
  return (
    <section
      className="bg-[#F8F7FF] dark:bg-[#0a0918] pb-20"
      id="results-section"
    >
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 pt-2">
          <div className="flex items-center gap-3">
            <span className="text-2xl">👩‍⚕️</span>
            <h2 className="text-2xl font-extrabold text-[#1E1E3A] dark:text-white">
              Good Matches
            </h2>
          </div>
          {hasSearched && (
            <span className="px-3 py-1 text-[13px] font-semibold text-[#8370FE] bg-[#F4F3FF] dark:bg-[#8370FE]/15 border border-[#E0DCFF] dark:border-[#8370FE]/30 rounded-full">
              {totalResults} results
            </span>
          )}
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="flex items-center justify-center py-20">
            <div className="w-10 h-10 border-4 border-[#8370FE]/30 border-t-[#8370FE] rounded-full animate-spin" />
          </div>
        )}

        {/* Empty state - no search yet */}
        {!isLoading && !hasSearched && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-[#1E1E3A] dark:text-white mb-2">
              Let's find an expert!
            </h3>
            <p className="text-[#676781] dark:text-gray-400 max-w-sm">
              Use the search filters above to find ADHD-friendly professionals
              near you.
            </p>
          </div>
        )}

        {/* No results */}
        {!isLoading && hasSearched && results.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="text-6xl mb-4">😕</div>
            <h3 className="text-xl font-bold text-[#1E1E3A] dark:text-white mb-2">
              No matches found
            </h3>
            <p className="text-[#676781] dark:text-gray-400 max-w-sm">
              Try different filters or{" "}
              <Link
                href="/add-experts"
                className="text-[#8370FE] font-semibold hover:underline"
              >
                add a professional
              </Link>{" "}
              you know.
            </p>
          </div>
        )}

        {/* Results grid */}
        {!isLoading && results.length > 0 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
              {results.map((expert) => (
                <div
                  key={expert.mhp_code}
                  className="bg-white dark:bg-white/5 border border-[#EBEBF0] dark:border-white/10 rounded-3xl p-6 flex flex-col items-center text-center hover:shadow-xl hover:shadow-black/5 hover:-translate-y-1 transition-all duration-300 group"
                >
                  {/* Avatar */}
                  <div className="relative mb-4">
                    <div className="w-20 h-20 rounded-full overflow-hidden bg-[#F0EEFF] dark:bg-[#8370FE]/20 flex items-center justify-center">

                      {expert.avatar_url ? (
                        <img
                          src={expert.avatar_url}
                          alt={expert.full_name}
                          width={80}
                          height={80}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-white text-2xl font-bold">
                          {[
                            expert.first_name?.[0],
                            expert.middle_name?.[0],
                            expert.last_name?.[0],
                          ]
                            .filter(Boolean)
                            .join("")}
                        </span>
                      )}

                    </div>
                  </div>
                  {/* Name & profession */}
                  <h3 className="font-bold text-[16px] text-[#1E1E3A] dark:text-white mb-0.5">
                    {expert.full_name}
                  </h3>
                  <p className="text-[13px] text-[#676781] dark:text-gray-400 capitalize mb-3">
                    {expert.profession}
                  </p>

                  {/* City & rating */}
                  <div className="flex items-center justify-center gap-3 text-[13px] text-[#676781] dark:text-gray-400 mb-4">
                    <span className="flex items-center gap-1">
                      <i className="bx bx-map-pin text-sm" />
                      {expert.city}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-[#D0CEFF]" />
                    <span className="flex items-center gap-1">
                      <i className="bx bx-star text-sm" />
                      {expert.review_count}{" "}
                      {expert.review_count === 1 ? "review" : "reviews"}
                    </span>
                  </div>

                  {/* Mode pill */}
                  <div className="flex flex-wrap justify-center gap-2 mb-5">
                    {expert.mode.map((mode) => (
                      <span
                        key={mode}
                        className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#F8F7FF] dark:bg-white/8 border border-[#EBEBF0] dark:border-white/10"
                      >
                        <i
                          className={
                            mode === "online"
                              ? "bx bx-video text-[#8370FE]"
                              : "bx bx-map text-[#8370FE]"
                          }
                        />
                        {mode === "online" ? "Online" : "Offline"}
                      </span>
                    ))}
                  </div>
                  {/* Reviews preview - placeholder until API ready */}
                  <div className="w-full mb-4 text-left">
                    <div className="flex items-center gap-1.5 mb-2">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <i
                            key={s}
                            className="bx bxs-star text-[#FFB800] text-xs"
                          />
                        ))}
                      </div>
                      <span className="text-[11px] font-semibold text-[#676781] dark:text-gray-400">
                        {expert.review_count} reviews
                      </span>
                    </div>

                    {expert.reviews.length > 0 ? (
                      <div className="bg-[#F8F7FF] dark:bg-white/5 rounded-xl px-3 py-2.5 border border-[#EBEBF0] dark:border-white/10">
                        <p className="text-[12.5px] text-[#676781] dark:text-gray-400 leading-relaxed line-clamp-2">
                          <span className="text-[#8370FE] mr-1">"</span>
                          {expert.reviews[0].review_text}
                          <span className="text-[#8370FE] ml-1">"</span>
                        </p>

                        <p className="text-[11px] text-[#9898A6] dark:text-gray-500 mt-1.5 font-semibold">
                          — {expert.reviews[0].reviewer_name}
                          {expert.reviews[0].reviewer_city
                            ? `, ${expert.reviews[0].reviewer_city}`
                            : ""}
                        </p>
                      </div>
                    ) : (
                      <div className="bg-[#F8F7FF] dark:bg-white/5 rounded-xl px-3 py-2.5 border border-dashed border-[#EBEBF0] dark:border-white/10">
                        <p className="text-[12.5px] text-[#9898A6] dark:text-gray-500 italic">
                          No reviews yet — be the first!
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 w-full">
                    <Link
                      href={`/expert/${expert.slug}`}
                      className="flex-1 py-2.5 text-[13.5px] font-bold text-[#1E1E3A] dark:text-white border-2 border-[#EBEBF0] dark:border-white/15 hover:border-[#8370FE] hover:text-[#8370FE] rounded-2xl transition-all duration-200"
                    >
                      View Profile
                    </Link>
                    <button className="w-10 h-10 flex items-center justify-center border-2 border-[#EBEBF0] dark:border-white/15 hover:border-[#8370FE] hover:text-[#8370FE] text-[#676781] dark:text-gray-400 rounded-2xl transition-all duration-200 shrink-0">
                      <i className="bx bx-plus text-lg" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-4">
                <button
                  onClick={onPrevPage}
                  disabled={currentPage === 1}
                  className="flex items-center gap-1.5 px-4 py-2 text-[13px] font-semibold text-[#8370FE] border border-[#E0DCFF] dark:border-[#8370FE]/30 rounded-xl hover:bg-[#F4F3FF] dark:hover:bg-[#8370FE]/10 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  <i className="bx bx-chevron-left" />
                  Previous
                </button>
                <span className="text-[13px] font-medium text-[#676781] dark:text-gray-400">
                  Page <strong>{currentPage}</strong> of{" "}
                  <strong>{totalPages}</strong>
                </span>
                <button
                  onClick={onNextPage}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-1.5 px-4 py-2 text-[13px] font-semibold text-[#8370FE] border border-[#E0DCFF] dark:border-[#8370FE]/30 rounded-xl hover:bg-[#F4F3FF] dark:hover:bg-[#8370FE]/10 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  Next
                  <i className="bx bx-chevron-right" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
