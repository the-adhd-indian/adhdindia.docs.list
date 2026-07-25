"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import ShowAllReviewsModal from "../experts/ShowAllReviewsModal";
import type { Professional, Props } from "@/types";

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

  const [selectedExpert, setSelectedExpert] = useState<Professional | null>(null);
  console.log (selectedExpert);

  useEffect(() => {
    console.log("Selected Expert:", selectedExpert);
    console.log("Reviews:", selectedExpert?.reviews);
  }, [selectedExpert]);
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
                            mode.toLowerCase() === "online"
                              ? "bx bx-video text-[#8370FE]"
                              : "bx bx-map text-[#8370FE]"
                          }
                        />
                        {mode.toLowerCase() === "online" ? "Online" : "Offline"}
                      </span>
                    ))}
                  </div>
                  {/* Reviews */}
                  <div className="w-full mb-4">
                    <div className="flex items-center gap-1.5 mb-2">
                      
                      <span className="text-[11px] font-semibold text-[#676781] dark:text-gray-400">
                        {expert.review_count} {expert.review_count === 1 ? "review" : "reviews"}
                      </span>
                    </div>

                     {expert.reviews.length === 0 ? (

                      <div className="rounded-xl border border-dashed border-[#EBEBF0] dark:border-white/10 p-4 text-center bg-[#F8F7FF] dark:bg-white/5">
                        <i className="bx bx-message-rounded-dots text-2xl text-[#8370FE]" />
                        <p className="mt-2 text-sm font-medium">
                          No reviews yet
                        </p>
                        <p className="text-xs text-gray-500">
                          Be the first to share your experience.
                        </p>
                      </div>

                      ) : (

                      <>
                        {expert.reviews.slice(0, 2).map((review) => (

                          <div
                            key={review.review_code}
                            className="mb-2 rounded-xl border border-[#EBEBF0] dark:border-white/10 bg-[#F8F7FF] dark:bg-white/5 p-3"
                          >

                            <div className="flex justify-between items-center mb-2">

                              <div className="w-8 h-8 rounded-full bg-[#8370FE] text-white flex items-center justify-center text-xs font-bold">
                                {getReviewerInitials(review.reviewer_name)}
                              </div>

                              <div className="flex">
                                {[1,2,3,4,5].map((i)=>(
                                  <i
                                    key={i}
                                    className={`bx ${
                                      i <= review.rating
                                        ? "bxs-star text-yellow-400"
                                        : "bx-star text-gray-300"
                                    }`}
                                  />
                                ))}
                              </div>

                            </div>

                            <p className="text-sm line-clamp-2">
                              {review.review_text}
                            </p>

                          </div>

                        ))}
                      <button
                        onClick={() => {
                          console.log("Clicked", expert);
                          setSelectedExpert(expert);
                        }}
                        className="w-full mt-2 text-sm font-semibold text-[#8370FE] hover:underline"
                      >
                        Show All ({expert.review_count}) Reviews
                      </button>
                      
                  </>
                  )}
                </div>
                  
                  {/* Actions */}

                    <div className="grid grid-cols-3 gap-2 w-full mt-auto">

                      {/* More Info */}

                      <Link
                        href={`/expert/${expert.slug}`}
                        target="_blank"
                        className="
                          flex items-center justify-center
                          rounded-xl
                          bg-[#8370FE]
                          hover:bg-[#7060EB]
                          text-white
                          font-semibold
                          text-[13px]
                          py-2.5
                          transition
                        "
                      >
                        More Info
                      </Link>

                      {/* Add Review */}

                      <button
                        onClick={() =>
                          alert("This feature will be added soon.")
                        }
                        className="
                          flex items-center justify-center
                          rounded-xl
                          border
                          border-[#8370FE]
                          text-[#8370FE]
                          hover:bg-[#F4F3FF]
                          font-semibold
                          text-[13px]
                          py-2.5
                          transition
                        "
                      >
                        Add Review
                      </button>

                      {/* Update */}

                      <button
                        onClick={() =>
                          alert("This feature will be added soon.")
                        }
                        className="
                          flex items-center justify-center
                          rounded-xl
                          border
                          border-dashed
                          border-gray-300
                          text-gray-500
                          hover:bg-gray-50
                          font-semibold
                          text-[13px]
                          py-2.5
                          transition
                        "
                      >
                        Update Info
                      </button>

</div>
                </div>
              ))}
            </div>
            
            {/* Show All Reviews Modal */}
            <ShowAllReviewsModal
              isOpen={selectedExpert !== null}
              onClose={() => setSelectedExpert(null)}
              expertName={selectedExpert?.full_name ?? ""}
              reviewCount={selectedExpert?.review_count ?? 0}
              reviews={selectedExpert?.reviews ?? []}
            />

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

function getReviewerInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}