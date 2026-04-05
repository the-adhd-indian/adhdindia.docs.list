"use client";

import { useState, useEffect } from "react";
import { useAuth } from "../../../context/AuthContext";
import toast from "react-hot-toast";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  expertId: string;
  expertName: string;
};

export default function AddReviewModal({ isOpen, onClose, expertId, expertName }: Props) {
  const { isLoggedIn, token, user } = useAuth();
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [username, setUsername] = useState("");
  const [city, setCity] = useState("");
  const [review, setReview] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user?.email) setUsername(user.email.split("@")[0]);
  }, [user]);

  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const handleClose = () => {
    setRating(0); setReview(""); setCity("");
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) { toast.error("Please select a rating!"); return; }
    if (!isLoggedIn) { toast.error("Please login to add a review!"); return; }

    setIsSubmitting(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/experts/${expertId}/reviews`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ username, rating, review, city }),
      });

      const data = await res.json();
      if (!data.success) throw new Error(data.message);

      toast.success("Review submitted! It will appear after approval. 🎉");
      handleClose();
    } catch (err: any) {
      toast.error(err.message ?? "Something went wrong!");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed top-0 left-0 right-0 bottom-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-md bg-white dark:bg-[#0d0b1e] rounded-3xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="h-1.5 bg-gradient-to-r from-[#8370FE] to-[#ff7a33]" />

        <div className="p-7">
          {/* Header */}
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-[19px] font-extrabold text-[#1E1E3A] dark:text-white">
                Add a Review
              </h2>
              <p className="text-[13px] text-[#676781] dark:text-gray-400 mt-0.5">
                for <span className="font-semibold text-[#8370FE]">{expertName}</span>
              </p>
            </div>
            <button
              onClick={handleClose}
              className="w-8 h-8 flex items-center justify-center rounded-xl text-[#9898A6] hover:text-[#1E1E3A] dark:hover:text-white hover:bg-[#F4F3FF] dark:hover:bg-white/10 transition-all cursor-pointer"
            >
              <i className="bx bx-x text-xl" />
            </button>
          </div>

          {!isLoggedIn ? (
            <div className="flex flex-col items-center py-8 text-center">
              <div className="text-4xl mb-3">🔐</div>
              <h3 className="text-[16px] font-bold text-[#1E1E3A] dark:text-white mb-2">
                Login required
              </h3>
              <p className="text-[13.5px] text-[#676781] dark:text-gray-400">
                Please login to add a review. This helps us prevent spam!
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">

              {/* Star rating */}
              <div className="flex flex-col gap-2">
                <label className="text-[13px] font-bold text-[#1E1E3A] dark:text-white">
                  Your Rating *
                </label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setRating(s)}
                      onMouseEnter={() => setHoveredRating(s)}
                      onMouseLeave={() => setHoveredRating(0)}
                      className="transition-transform hover:scale-110"
                    >
                      <i className={`bx text-3xl ${
                        s <= (hoveredRating || rating)
                          ? "bxs-star text-[#FFB800]"
                          : "bx-star text-[#D0CEFF] dark:text-gray-600"
                      }`} />
                    </button>
                  ))}
                  {rating > 0 && (
                    <span className="ml-2 text-[13px] font-semibold text-[#676781] dark:text-gray-400">
                      {["", "Poor", "Fair", "Good", "Very Good", "Excellent"][rating]}
                    </span>
                  )}
                </div>
              </div>

              {/* Username */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-bold text-[#1E1E3A] dark:text-white">
                  Your Name / Alias *
                </label>
                <input
                  type="text"
                  placeholder="How should we display your name?"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 bg-[#F8F7FF] dark:bg-white/8 border border-[#E8E6FF] dark:border-white/15 rounded-xl text-[14px] text-[#1E1E3A] dark:text-white placeholder-[#9898A6] focus:outline-none focus:border-[#8370FE] focus:ring-2 focus:ring-[#8370FE]/20 transition-all"
                />
              </div>

              {/* City */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-bold text-[#1E1E3A] dark:text-white">
                  Your City
                </label>
                <input
                  type="text"
                  placeholder="e.g. Mumbai"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#F8F7FF] dark:bg-white/8 border border-[#E8E6FF] dark:border-white/15 rounded-xl text-[14px] text-[#1E1E3A] dark:text-white placeholder-[#9898A6] focus:outline-none focus:border-[#8370FE] focus:ring-2 focus:ring-[#8370FE]/20 transition-all"
                />
              </div>

              {/* Review */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-bold text-[#1E1E3A] dark:text-white">
                  Your Review *
                </label>
                <p className="text-[12px] text-[#9898A6] dark:text-gray-500">
                  Share how friendly they were, their understanding of ADHD, stance on stimulants, etc.
                </p>
                <textarea
                  rows={5}
                  placeholder="Tell others about your experience..."
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                  required
                  minLength={10}
                  maxLength={500}
                  className="w-full px-4 py-2.5 bg-[#F8F7FF] dark:bg-white/8 border border-[#E8E6FF] dark:border-white/15 rounded-xl text-[14px] text-[#1E1E3A] dark:text-white placeholder-[#9898A6] focus:outline-none focus:border-[#8370FE] focus:ring-2 focus:ring-[#8370FE]/20 transition-all resize-none"
                />
                <span className="text-right text-[12px] text-[#9898A6] dark:text-gray-500">
                  {review.length} / 500
                </span>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-[#ff7a33] hover:bg-[#e86820] disabled:opacity-60 disabled:cursor-not-allowed text-white text-[14px] font-bold rounded-xl shadow-md shadow-[#ff7a33]/25 hover:-translate-y-px transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <i className="bx bx-send text-lg" />
                    Submit Review
                  </>
                )}
              </button>

              <p className="text-center text-[12px] text-[#9898A6] dark:text-gray-500">
                Reviews are moderated before appearing publicly
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}