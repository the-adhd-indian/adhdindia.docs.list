"use client";

import { useState, useEffect } from "react";
import type { Review } from "@/types";

type Props = {
  isOpen: boolean;
  onClose: () => void;

  expertName: string;
  reviewCount: number;

  reviews: Review[];
};

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .map((x) => x[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function ShowAllReviewsModal({
  isOpen,
  onClose,
  expertName,
  reviewCount,
  reviews,
}: Props) {
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);

  console.log("Modal render", {
    isOpen,
    expertName,
    reviewCount,
    reviews,
    });
    
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex justify-center items-center p-5">

      <div className="bg-white dark:bg-[#111] rounded-3xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden">

        {/* Header */}

        <div className="flex items-center justify-between px-6 py-5 border-b">

          <button
            onClick={() => {
              if (selectedReview) {
                setSelectedReview(null);
              } else {
                onClose();
              }
            }}
            className="flex items-center gap-2 text-sm font-semibold hover:text-[#8370FE]"
          >
            <i className="bx bx-arrow-back text-xl" />
            Back
          </button>

          <h2 className="font-bold text-lg text-center">
            {selectedReview
              ? expertName
              : `${expertName}: All ${reviewCount} Reviews`}
          </h2>

          <button
            onClick={onClose}
            className="hover:text-red-500"
          >
            <i className="bx bx-x text-xl" />
          </button>

        </div>

        {/* Body */}

        <div className="overflow-y-auto flex-1">

          {selectedReview ? (

            <div className="p-8">

              {/* Reviewer */}

              <div className="flex justify-between">

                <div>

                  <div className="w-14 h-14 rounded-full bg-[#8370FE] text-white font-bold flex items-center justify-center text-lg">
                    {initials(selectedReview.reviewer_name)}
                  </div>

                  <div className="mt-3 flex items-center gap-1 text-sm text-gray-500">
                    <i className="bx bx-map-pin text-lg" />
                    {selectedReview.reviewer_city ?? "Unknown"}
                  </div>

                  {selectedReview.is_self_promotion && (
                    <div className="inline-block mt-3 px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-semibold">
                      Self Promo
                    </div>
                  )}

                </div>

                <div className="text-right">

                  <div className="flex justify-end">

                    {[1,2,3,4,5].map(i=>(
                      <span
                        key={i}
                        className={`text-xl ${
                          i <= selectedReview.rating
                            ? "text-yellow-400"
                            : "text-gray-300"
                        }`}
                      >
                        ★
                      </span>
                    ))}

                  </div>

                  <div className="text-xs text-gray-500 mt-2">

                    {selectedReview.created_at
                      ? new Date(selectedReview.created_at).toLocaleDateString()
                      : ""}

                  </div>

                </div>

              </div>

              {/* Quote */}

              <div className="relative mt-10">

                <span className="absolute -top-5 -left-2 text-6xl text-[#8370FE]/20">
                  ❝
                </span>

                <p className="text-[15px] leading-8 text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                  {selectedReview.review_text}
                </p>

                <span className="absolute -bottom-10 right-0 text-6xl text-[#8370FE]/20 rotate-180">
                  ❝
                </span>

              </div>

            </div>

          ) : (

            reviews.map((review) => (

              <div
                key={review.review_code}
                onClick={() => setSelectedReview(review)}
                className="cursor-pointer px-6 py-5 hover:bg-[#F8F7FF] dark:hover:bg-white/5 transition"
              >

                <div className="flex justify-between">

                  {/* Left */}

                  <div className="flex gap-4">

                    <div className="w-12 h-12 rounded-full bg-[#8370FE] text-white flex items-center justify-center font-bold">

                      {initials(review.reviewer_name)}

                    </div>

                    <div>

                      <div className="font-semibold">
                        {initials(review.reviewer_name)}
                      </div>

                      <div className="text-xs text-gray-500 mt-1">
                        {review.reviewer_city ?? "Unknown"}
                      </div>

                      {review.is_self_promotion && (

                        <div className="mt-2 inline-flex px-2 py-1 rounded-full bg-amber-100 text-amber-700 text-[11px] font-semibold">

                          Self Promo

                        </div>

                      )}

                    </div>

                  </div>

                  {/* Right */}

                  <div className="text-right">

                    <div>

                      {[1,2,3,4,5].map(i=>(

                        <span
                          key={i}
                          className={`${
                            i<=review.rating
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }`}
                        >
                          ★
                        </span>

                      ))}

                    </div>

                    <div className="text-xs text-gray-500 mt-2">

                      {review.created_at
                        ? new Date(review.created_at).toLocaleDateString()
                        : ""}

                    </div>

                  </div>

                </div>

                <div className="relative mt-5">

                  <span className="absolute -top-3 left-0 text-4xl text-[#8370FE]/20">

                    ❝

                  </span>

                  <p className="pl-5 line-clamp-3 text-sm leading-7">

                    {review.review_text}

                  </p>

                </div>

                <hr className="mt-6" />

              </div>

            ))

          )}

        </div>

      </div>

    </div>
  );
}