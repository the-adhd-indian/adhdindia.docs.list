"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import ShowAllReviewsModal from "@/app/components/experts/ShowAllReviewsModal";
import type { Professional } from "@/types/professional";
import { toast } from "react-hot-toast/headless";

type ExpertPageClientProps = {
  slug: string;
};

export default function ExpertPage({
  slug,
}: ExpertPageClientProps) {

  // We'll swap slug to mhp_code later if required.

  const [expert, setExpert] = useState<Professional | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [showReviews, setShowReviews] = useState(false);

  useEffect(() => {
    async function loadExpert() {
      console.log("Fetching:", `/api/experts/${slug}`);
      try {
        setLoading(true);

        const response = await fetch(`/api/experts/${slug}`);
        console.log("Status:", response.status);
        console.log("Response:", response);

        const json = await response.json();

        console.log("JSON:", json);

  
        if (!json.success) {
          throw new Error(json.message);
        }

        setExpert(json.data);
        console.log("Expert loaded:", json.data);
      } catch (err) {
        console.error(err);

        setError("Unable to load professional.");
      } finally {
        setLoading(false);
      }
    }

    loadExpert();
  }, [slug]);

  function reviewerInitials(name: string) {
    return name
      .trim()
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  }

  function reviewDate(String: string) {
    const date = new Date(String);
    return date.toLocaleDateString();
  }

  function professionalInitials() {
    if (!expert) return "";

    return [
      expert.first_name?.[0],
      expert.middle_name?.[0],
      expert.last_name?.[0],
    ]
      .filter(Boolean)
      .join("")
      .toUpperCase();
  }

  function renderStars(rating: number | null) {
    const rounded = Math.round(rating ?? 0);

    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <i
            key={i}
            className={`bx ${
              i <= rounded
                ? "bxs-star text-yellow-400"
                : "bx-star text-gray-300"
            }`}
          />
        ))}
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !expert) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-5">
        <h1 className="text-3xl font-bold">
          Professional not found
        </h1>

        <p className="text-gray-500">
          {error || "The requested professional does not exist."}
        </p>

        <Link
          href="/"
          className="px-5 py-3 rounded-xl bg-primary text-white"
        >
          Go Back
        </Link>
      </div>
    );
  }

  return (
    <>
      <ShowAllReviewsModal
        isOpen={showReviews}
        onClose={() => setShowReviews(false)}
        expertName={expert.full_name}
        reviewCount={expert.review_count ?? 0}
        reviews={expert.reviews}
      />

      <main className="bg-[#F8F7FF] dark:bg-[#090816] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* ================= HERO ================= */}
            <section className="bg-white dark:bg-[#121222] rounded-3xl border border-[#EBEBF0] dark:border-white/10 overflow-hidden">
              <div className="p-8">
                <div className="flex flex-col lg:flex-row gap-8">

                  {/* Avatar */}
                  <div className="shrink-0">
                    <div className="w-36 h-36 rounded-full overflow-hidden bg-[#F3F2FF]">
                      {expert.avatar_url ? (
                        <Image
                          src={expert.avatar_url}
                          alt={expert.full_name}
                          width={144}
                          height={144}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-[#8370FE]">
                          {professionalInitials()}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Main Info */}
                  <div className="flex-1">
                    <h1 className="text-4xl font-extrabold text-[#1E1E3A] dark:text-white">
                      {expert.full_name}
                    </h1>
                    <p className="text-lg text-gray-500 mt-2">
                      {expert.profession}
                    </p>

                    {/* Rating */}
                    <div className="flex items-center gap-3 mt-5">
                      {renderStars(expert.average_rating)}
                      <span className="font-semibold">
                        {expert.average_rating ?? "No Rating"}
                      </span>
                      <span className="text-gray-500">
                        ({expert.review_count ?? 0} Reviews)
                      </span>
                    </div>

                    {/* Consultation Mode */}
                    <div className="flex flex-wrap gap-2 mt-6">
                      {expert.mode.map(mode => (
                        <span
                          key={mode}
                          className={`px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2
                          ${
                            mode.toLowerCase() === "online"
                              ? "bg-green-100 text-green-700"
                              : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          <i
                            className={
                              mode.toLowerCase() === "online"
                                ? "bx bx-video"
                                : "bx bx-map"
                            }
                          />
                          {mode}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

          {/* ================= META GRID ================= */}
            <section className="mt-8">
              <div className="grid md:grid-cols-2 gap-6">

                {/* Profession */}
                  <div className="rounded-3xl bg-white dark:bg-[#121222] border border-[#EBEBF0] dark:border-white/10 p-6">
                    <h3 className="font-bold mb-4">
                      Professional Role
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {expert.profession_tags?.map(tag=>(
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-[#F3F2FF] text-[#8370FE] text-sm font-semibold"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

              {/* Target Groups */}
                <div className="rounded-3xl bg-white dark:bg-[#121222] border p-6">
                  <h3 className="font-bold mb-4">
                    Target Groups
                  </h3>
                  <div className="flex flex-wrap gap-2"> 
                    {expert.target_group_tags?.map(tag=>(
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-pink-100 text-pink-700 text-sm font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

              {/* Focus Areas */}
                <div className="rounded-3xl bg-white dark:bg-[#121222] border p-6">
                  <h3 className="font-bold mb-4">
                    Focus Areas
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {expert.focus_area_tags?.map(tag=>(
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

              {/* Focus Areas */}
                <div className="rounded-3xl bg-white dark:bg-[#121222] border p-6">
                  <h3 className="font-bold mb-4">
                    Focus Areas
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {expert.focus_area_tags?.map(tag=>(
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

              {/* Modalities */}

                <div className="rounded-3xl bg-white dark:bg-[#121222] border p-6">
                  <h3 className="font-bold mb-4">
                    Modalities
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {expert.modality_tags?.map(tag=>(
                      <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-sm font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

              {/* Therapeutic Approach */}
                <div className="md:col-span-2 rounded-3xl bg-white dark:bg-[#121222] border p-6">
                  <h3 className="font-bold mb-4">
                    Therapeutic Approach
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {expert.approach_tags?.map(tag=>(
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-cyan-100 text-cyan-700 text-sm font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>

          {/* ================= CONTACT DETAILS ================= */}
            <section className="mt-10">
              <div className="rounded-3xl bg-white dark:bg-[#121222] border border-[#EBEBF0] dark:border-white/10 p-8">
                <h2 className="text-2xl font-bold flex items-center gap-3 mb-8">
                  <i className="bx bx-id-card text-[#8370FE]" />
                  Contact Details
                </h2>
                <div className="grid lg:grid-cols-2 gap-8">
                  {/* CONTACT */}
                  <div className="rounded-2xl border border-[#EBEBF0] dark:border-white/10 p-6">
                    <h3 className="font-bold mb-5">
                      Contact Information
                    </h3>
                    <div className="space-y-5">
                      {expert.contact_number && (
                        <div className="flex gap-3">
                          <i className="bx bx-phone text-xl text-[#8370FE]" />
                          <div>
                            <div className="text-xs uppercase text-gray-500">
                              Phone
                            </div>
                            <div className="font-medium">
                              {expert.contact_number}
                            </div>
                          </div>
                        </div>
                      )}

                      {expert.contact_whatsapp && (
                        <div className="flex gap-3">
                          <i className="bx bxl-whatsapp text-xl text-green-600" />
                          <div>
                            <div className="text-xs uppercase text-gray-500">
                              WhatsApp
                            </div>
                            <div className="font-medium">
                              {expert.contact_whatsapp}
                            </div>
                          </div>
                        </div>
                      )}

                      {expert.contact_email && (
                        <div className="flex gap-3">
                          <i className="bx bx-envelope text-xl text-[#8370FE]" />
                          <div>
                            <div className="text-xs uppercase text-gray-500">
                              Email
                            </div>
                            <div className="font-medium break-all">
                              {expert.contact_email}
                            </div>
                          </div>
                        </div>
                      )}

                      {expert.online_website_url && (
                        <div className="flex gap-3">
                          <i className="bx bx-globe text-xl text-[#8370FE]" />
                          <div>
                            <div className="text-xs uppercase text-gray-500">
                              Website
                            </div>
                            <a
                              href={expert.online_website_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#8370FE] hover:underline break-all"
                            >
                              {expert.online_website_url}
                            </a>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* ADDRESS */}
                  <div className="rounded-2xl border border-[#EBEBF0] dark:border-white/10 p-6">
                    <h3 className="font-bold mb-5">
                      Practice Address
                    </h3>
                    <div className="flex gap-4">
                      <i className="bx bx-map-pin text-2xl text-[#8370FE]" />
                      <div className="space-y-1 text-gray-700 dark:text-gray-300">
                        {expert.address1 && <div>{expert.address1}</div>}
                        {expert.address2 && <div>{expert.address2}</div>}
                        {expert.address3 && <div>{expert.address3}</div>}
                        {(expert.province || expert.pincode) && (
                          <div>
                            {expert.province}
                            {expert.province && expert.pincode && ", "}
                            {expert.pincode}
                          </div>
                        )}
                        {expert.city && (
                          <div className="font-semibold mt-2">
                            {expert.city}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>        


          {/* ================= ADHD INFORMATION ================= */}
            <section className="mt-10">
              <div className="rounded-3xl bg-white dark:bg-[#121222] border border-[#EBEBF0] dark:border-white/10 p-8">
                <h2 className="text-2xl font-bold flex items-center gap-3 mb-8">
                  <i className="bx bx-brain text-[#8370FE]" />
                  ADHD Information
                </h2>
                <div className="space-y-5">
                  <div className="rounded-2xl border overflow-hidden">
                    <div className="bg-[#F8F7FF] dark:bg-[#1B1A2F] px-5 py-3 font-semibold">
                      Do they diagnose ADHD?
                    </div>
                    <div className="px-5 py-4">
                      {expert.adhd_diagnosis_type ?? "Unknown"}
                    </div>
                  </div>
                  <div className="rounded-2xl border overflow-hidden">
                    <div className="bg-[#F8F7FF] dark:bg-[#1B1A2F] px-5 py-3 font-semibold">
                      Do they prescribe stimulants?
                    </div>
                    <div className="px-5 py-4">
                      {expert.prescribes_stimulants ?? "Unknown"}
                    </div>
                  </div>
                  <div className="rounded-2xl border overflow-hidden">
                    <div className="bg-[#F8F7FF] dark:bg-[#1B1A2F] px-5 py-3 font-semibold">
                      Do they accept previous diagnosis?
                    </div>
                    <div className="px-5 py-4">
                      {expert.accept_prev_diagnosis ?? "Unknown"}
                    </div>
                  </div>
                  <div className="rounded-2xl border overflow-hidden">
                    <div className="bg-[#F8F7FF] dark:bg-[#1B1A2F] px-5 py-3 font-semibold">
                      Are they an ADHD Specialist?
                    </div>
                    <div className="px-5 py-4">
                      {expert.adhd_specialist ?? "Unknown"}
                    </div>
                  </div>
                </div>

                {/* Fees */}
                <div className="mt-8 grid md:grid-cols-2 gap-6">
                  <div className="rounded-2xl border p-5">
                    <div className="text-sm uppercase tracking-wide text-gray-500 mb-2">
                      Diagnosis Charges
                    </div>
                    <div className="text-2xl font-bold">
                      {expert.diagnosis_charges
                        ? `₹${expert.diagnosis_charges}`
                        : "Not Available"}
                    </div>
                  </div>
                  <div className="rounded-2xl border p-5">
                    <div className="text-sm uppercase tracking-wide text-gray-500 mb-2">
                      Diagnosis Notes
                    </div>
                    <div className="leading-7">
                      {expert.diagnosis_notes ?? "No additional notes."}
                    </div>
                  </div>
                </div>
              </div>
            </section>              
          
          {/* ================= ACTION BUTTONS ================= */}
            <section className="mt-10">
              <div className="rounded-3xl bg-white dark:bg-[#121222] border border-[#EBEBF0] dark:border-white/10 p-8">
                <div className="grid md:grid-cols-3 gap-4">
                  
                  {/* Show All Reviews */}
                  <button
                    onClick={() => setShowReviews(true)}
                    className="flex items-center justify-center gap-2 rounded-2xl bg-[#8370FE] hover:bg-[#715CFA] text-white font-semibold py-4 transition"
                  >
                    <i className="bx bx-message-square-detail text-xl" />
                    Show All ({expert.review_count ?? 0}) Reviews
                  </button>

                  {/* Add Review */}
                  <button
                    onClick={() =>
                      toast("This feature will be added soon.")
                    }
                    className="flex items-center justify-center gap-2 rounded-2xl border border-[#8370FE] text-[#8370FE] hover:bg-[#F8F7FF] dark:hover:bg-[#1B1A2F] font-semibold py-4 transition"
                  >
                    <i className="bx bx-edit-alt text-lg" />
                    Add Review
                  </button>

                  {/* Update Info */}
                  <button
                    onClick={() =>
                      toast("This feature will be added soon.")
                    }
                    className="flex items-center justify-center gap-2 rounded-2xl border border-[#EBEBF0] dark:border-white/10 hover:border-[#8370FE] hover:text-[#8370FE] font-semibold py-4 transition"
                  >
                    <i className="bx bx-refresh text-lg" />
                    Update Info
                  </button>
                </div>
              </div>
            </section>
          
          {/* ================= REVIEWS ================= */}
            <section className="mt-16">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-extrabold">
                    Community Reviews
                  </h2>
                  <p className="text-gray-500 mt-2">
                    Honest experiences shared by people in the ADHD community.
                  </p>
                </div>
                <button
                  onClick={() => setShowReviews(true)}
                  className="hidden md:flex items-center gap-2 text-[#8370FE] font-semibold hover:underline"
                >
                  View All Reviews
                  <i className="bx bx-right-arrow-alt" />
                </button>
              </div>

              {/* Review Cards */}
              <div className="space-y-5">
                {expert.reviews?.length ? (
                  expert.reviews.map((review) => (
                    <div
                      key={review.review_code}
                      className="rounded-3xl bg-white dark:bg-[#121222] border border-[#EBEBF0] dark:border-white/10 p-6"
                    >
                      <div className="flex justify-between">

                        {/* Left */}
                        <div className="flex gap-4">

                          {/* Avatar */}
                          <div className="w-12 h-12 rounded-full bg-[#8370FE] text-white font-bold flex items-center justify-center">
                            {reviewerInitials(review.reviewer_name)}
                          </div>

                          {/* Reviewer Info */}
                          <div>

                            <div className="font-semibold">
                              {reviewerInitials(review.reviewer_name)}
                            </div>

                            {review.reviewer_city && (
                              <div className="text-sm text-gray-500">
                                {review.reviewer_city}
                              </div>
                            )}

                            {review.is_self_promotion && (
                              <div className="mt-2 inline-flex rounded-full bg-amber-100 text-amber-700 text-xs font-semibold px-3 py-1">
                                Self Promotion
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Right */}
                        <div className="text-right shrink-0">
                          {renderStars(review.rating)}
                          <div className="text-xs text-gray-500 mt-2">
                            {reviewDate(review.created_at?.toString() || "")}
                          </div>
                        </div>
                      </div>

                      {/* Review */}
                      <p className="mt-5 leading-7 text-gray-700 dark:text-gray-300 whitespace-pre-line">
                        {review.review_text}
                      </p>
                    </div>
                  ))
                ) : (
                  <div className="rounded-2xl border border-dashed p-8 text-center text-gray-500">
                    No reviews yet.
                  </div>
                )}
              </div>
              </section>
        </div>
      </main>
    </>

  );

}

