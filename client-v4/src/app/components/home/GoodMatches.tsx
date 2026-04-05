import Link from "next/link";

type Expert = {
  id: string;
  name: string;
  slug: string;
  profession: string;
  city: string;
  state: string;
  mode: string;
  review_count: number;
  avatar_color: string;
  contact: { phone?: string };
};

type Props = {
  results: Expert[];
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
                  key={expert.id}
                  className="bg-white dark:bg-white/5 border border-[#EBEBF0] dark:border-white/10 rounded-3xl p-6 flex flex-col items-center text-center hover:shadow-xl hover:shadow-black/5 hover:-translate-y-1 transition-all duration-300 group"
                >
                  {/* Avatar */}
                  <div className="relative mb-4">
                    <div
                      className="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-bold bg-[#F0EEFF] dark:bg-[#8370FE]/20"
                      style={{ color: expert.avatar_color || "#8370FE" }}
                    >
                      {expert.name
                        .split(" ")
                        .map((n: string) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                    {/* Verified badge */}
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-white dark:bg-[#0d0b1e] border-2 border-white dark:border-[#0d0b1e] rounded-full flex items-center justify-center">
                      <i className="bx bx-check-circle text-[#8370FE] text-sm" />
                    </div>
                  </div>

                  {/* Name & profession */}
                  <h3 className="font-bold text-[16px] text-[#1E1E3A] dark:text-white mb-0.5">
                    {expert.name}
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
                  <div className="flex items-center gap-1.5 px-4 py-1.5 bg-[#F8F7FF] dark:bg-white/8 rounded-full text-[13px] font-medium text-[#676781] dark:text-gray-400 mb-5 border border-[#EBEBF0] dark:border-white/10">
                    <i className="bx bx-video text-sm text-[#8370FE]" />
                    <span className="capitalize">
                      {expert.mode === "both"
                        ? "Online & In-Person"
                        : expert.mode === "online"
                          ? "Online"
                          : "In-Person"}
                    </span>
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

                    {expert.review_count > 0 ? (
                      <div className="bg-[#F8F7FF] dark:bg-white/5 rounded-xl px-3 py-2.5 border border-[#EBEBF0] dark:border-white/10">
                        <p className="text-[12.5px] text-[#676781] dark:text-gray-400 leading-relaxed line-clamp-2">
                          <span className="text-[#8370FE] mr-1">"</span>
                          Very friendly and approachable. Open to stimulants and
                          therapy. Highly recommended for ADHD.
                          <span className="text-[#8370FE] ml-1">"</span>
                        </p>
                        <p className="text-[11px] text-[#9898A6] dark:text-gray-500 mt-1.5 font-semibold">
                          — B, Mumbai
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
