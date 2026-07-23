"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import ShowAllReviewsModal from "@/app/components/experts/ShowAllReviewsModal";
import AddReviewModal from "@/app/components/experts/AddReviewModal";
import type { Professional } from "@/types/professional";
import { toast } from "react-hot-toast/headless";

type ExpertPageClientProps = {
  slug: string;
};

const TAG_STYLES: Record<string, string> = {
  purple: "bg-[#F3F2FF] text-[#8370FE] dark:bg-[#8370FE]/15 dark:text-[#b4a8ff]",
  pink: "bg-pink-100 text-pink-700 dark:bg-pink-500/15 dark:text-pink-300",
  green: "bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-300",
  orange: "bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300",
  cyan: "bg-cyan-100 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300",
};

/** Renders a labelled group of tag chips, or nothing when the list is empty. */
function TagGroup({
  label,
  tags,
  color,
}: {
  label: string;
  tags: string[] | null | undefined;
  color: keyof typeof TAG_STYLES;
}) {
  if (!tags || tags.length === 0) return null;

  return (
    <div>
      <h3 className="text-xs font-bold uppercase tracking-wide text-[#676781] dark:text-gray-400 mb-3">
        {label}
      </h3>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className={`px-3 py-1 rounded-full text-sm font-semibold ${TAG_STYLES[color]}`}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

/** A single contact row: icon + label + value (value can be a link). */
function ContactRow({
  icon,
  iconColor = "text-[#8370FE]",
  label,
  children,
}: {
  icon: string;
  iconColor?: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-3">
      <i className={`bx ${icon} text-xl ${iconColor} shrink-0 mt-0.5`} />
      <div className="min-w-0">
        <div className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
          {label}
        </div>
        <div className="font-medium text-[#1E1E3A] dark:text-gray-200 break-words">
          {children}
        </div>
      </div>
    </div>
  );
}

export default function ExpertPage({ slug }: ExpertPageClientProps) {
  const [expert, setExpert] = useState<Professional | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showReviews, setShowReviews] = useState(false);
  const [showAddReview, setShowAddReview] = useState(false);

  useEffect(() => {
    async function loadExpert() {
      try {
        setLoading(true);
        const response = await fetch(`/api/experts/${slug}`);
        const json = await response.json();

        if (!json.success) {
          throw new Error(json.message);
        }

        setExpert(json.data);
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

  function reviewDate(value: string) {
    if (!value) return "";
    return new Date(value).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  function professionalInitials() {
    if (!expert) return "";
    return [expert.first_name?.[0], expert.middle_name?.[0], expert.last_name?.[0]]
      .filter(Boolean)
      .join("")
      .toUpperCase();
  }

  function renderStars(rating: number | null) {
    const rounded = Math.round(rating ?? 0);
    return (
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <i
            key={i}
            className={`bx ${
              i <= rounded
                ? "bxs-star text-yellow-400"
                : "bx-star text-gray-300 dark:text-white/20"
            }`}
          />
        ))}
      </div>
    );
  }

  function formatFee() {
    if (!expert) return null;
    const { consultation_fee_min: min, consultation_fee_max: max, consultation_charges: flat } =
      expert;
    if (min && max) return `₹${min} – ₹${max}`;
    if (flat) return `₹${flat}`;
    if (min) return `From ₹${min}`;
    return null;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-[#F8F7FF] dark:bg-[#090816]">
        <div className="w-12 h-12 border-4 border-[#8370FE]/30 border-t-[#8370FE] rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !expert) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-5 bg-[#F8F7FF] dark:bg-[#090816] px-6 text-center">
        <div className="text-6xl">😕</div>
        <h1 className="text-3xl font-bold text-[#1E1E3A] dark:text-white">
          Professional not found
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          {error || "The requested professional does not exist."}
        </p>
        <Link
          href="/"
          className="px-5 py-3 rounded-xl bg-[#8370FE] hover:bg-[#715CFA] text-white font-semibold transition"
        >
          Go Back
        </Link>
      </div>
    );
  }

  const fee = formatFee();
  const hasAnyTags = !!(
    expert.profession_tags?.length ||
    expert.target_group_tags?.length ||
    expert.focus_area_tags?.length ||
    expert.modality_tags?.length ||
    expert.approach_tags?.length
  );
  const hasContact = !!(
    expert.contact_number ||
    expert.contact_whatsapp ||
    expert.contact_email ||
    expert.online_website_url
  );
  const hasAddress = !!(
    expert.address1 ||
    expert.address2 ||
    expert.address3 ||
    expert.city
  );

  const adhdFacts = [
    { icon: "bx-search-alt", q: "Diagnoses ADHD?", a: expert.adhd_diagnosis_type },
    { icon: "bx-capsule", q: "Prescribes stimulants?", a: expert.prescribes_stimulants },
    { icon: "bx-check-shield", q: "Accepts previous diagnosis?", a: expert.accept_prev_diagnosis },
    { icon: "bx-brain", q: "ADHD specialist?", a: expert.adhd_specialist },
  ];

  const cardClass =
    "rounded-3xl bg-white dark:bg-[#121222] border border-[#EBEBF0] dark:border-white/10";
  const headingClass =
    "text-lg font-bold text-[#1E1E3A] dark:text-white flex items-center gap-2.5";

  return (
    <>
      <ShowAllReviewsModal
        isOpen={showReviews}
        onClose={() => setShowReviews(false)}
        expertName={expert.full_name}
        reviewCount={expert.review_count ?? 0}
        reviews={expert.reviews}
      />

      <AddReviewModal
        isOpen={showAddReview}
        onClose={() => setShowAddReview(false)}
        expertId={expert.slug}
        expertName={expert.full_name}
      />

      <main className="bg-[#F8F7FF] dark:bg-[#090816] min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
          {/* Back link */}
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#676781] dark:text-gray-400 hover:text-[#8370FE] transition mb-5"
          >
            <i className="bx bx-chevron-left text-lg" />
            Back to search
          </Link>

          {/* ================= HERO ================= */}
          <section className={`${cardClass} overflow-hidden`}>
            {/* accent strip */}
            <div className="h-2 bg-gradient-to-r from-[#8370FE] via-[#a78bfa] to-[#f0abfc]" />
            <div className="p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row gap-6">
                {/* Avatar */}
                <div className="shrink-0 mx-auto sm:mx-0">
                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden bg-[#F3F2FF] dark:bg-[#8370FE]/15 ring-4 ring-[#F3F2FF] dark:ring-white/10">
                    {expert.avatar_url ? (
                      <Image
                        src={expert.avatar_url}
                        alt={expert.full_name}
                        width={128}
                        height={128}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-[#8370FE]">
                        {professionalInitials()}
                      </div>
                    )}
                  </div>
                </div>

                {/* Main info */}
                <div className="flex-1 text-center sm:text-left">
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E1E3A] dark:text-white">
                    {expert.full_name}
                  </h1>
                  <p className="text-base text-[#676781] dark:text-gray-400 capitalize mt-1">
                    {expert.profession}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center justify-center sm:justify-start gap-2.5 mt-4">
                    {renderStars(expert.average_rating)}
                    <span className="font-bold text-[#1E1E3A] dark:text-white">
                      {expert.average_rating ?? "—"}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      ({expert.review_count ?? 0} reviews)
                    </span>
                  </div>

                  {/* Mode chips */}
                  <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-4">
                    {expert.mode.map((mode) => (
                      <span
                        key={mode}
                        className={`px-3.5 py-1.5 rounded-full text-sm font-semibold flex items-center gap-1.5 ${
                          mode.toLowerCase() === "online"
                            ? "bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-300"
                            : "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300"
                        }`}
                      >
                        <i className={mode.toLowerCase() === "online" ? "bx bx-video" : "bx bx-map"} />
                        {mode}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick facts strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-7 pt-6 border-t border-[#EBEBF0] dark:border-white/10">
                <div className="flex items-center gap-3">
                  <i className="bx bx-map-pin text-xl text-[#8370FE]" />
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                      Location
                    </div>
                    <div className="font-semibold text-[#1E1E3A] dark:text-white">
                      {expert.city ?? "Not specified"}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <i className="bx bx-wallet text-xl text-[#8370FE]" />
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                      Consultation
                    </div>
                    <div className="font-semibold text-[#1E1E3A] dark:text-white">
                      {fee ?? "Not available"}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <i className="bx bx-brain text-xl text-[#8370FE]" />
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                      ADHD Specialist
                    </div>
                    <div className="font-semibold text-[#1E1E3A] dark:text-white capitalize">
                      {expert.adhd_specialist ?? "Unknown"}
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
                <button
                  onClick={() => setShowReviews(true)}
                  className="flex items-center justify-center gap-2 rounded-2xl bg-[#8370FE] hover:bg-[#715CFA] text-white font-semibold py-3 transition"
                >
                  <i className="bx bx-message-square-detail text-lg" />
                  All Reviews ({expert.review_count ?? 0})
                </button>
                <button
                  onClick={() => setShowAddReview(true)}
                  className="flex items-center justify-center gap-2 rounded-2xl border border-[#8370FE] text-[#8370FE] hover:bg-[#F8F7FF] dark:hover:bg-[#1B1A2F] font-semibold py-3 transition"
                >
                  <i className="bx bx-edit-alt text-lg" />
                  Add Review
                </button>
                <button
                  onClick={() => toast("This feature will be added soon.")}
                  className="flex items-center justify-center gap-2 rounded-2xl border border-[#EBEBF0] dark:border-white/10 text-[#676781] dark:text-gray-300 hover:border-[#8370FE] hover:text-[#8370FE] font-semibold py-3 transition"
                >
                  <i className="bx bx-refresh text-lg" />
                  Update Info
                </button>
              </div>
            </div>
          </section>

          {/* ================= CONTENT GRID ================= */}
          <div className="grid lg:grid-cols-3 gap-6 mt-6">
            {/* ---------- MAIN COLUMN ---------- */}
            <div className="lg:col-span-2 space-y-6">
              {/* Specialties */}
              {hasAnyTags && (
                <section className={`${cardClass} p-6 sm:p-7`}>
                  <h2 className={`${headingClass} mb-6`}>
                    <i className="bx bx-purchase-tag text-[#8370FE]" />
                    Specialties &amp; Approach
                  </h2>
                  <div className="space-y-6">
                    <TagGroup label="Professional Role" tags={expert.profession_tags} color="purple" />
                    <TagGroup label="Target Groups" tags={expert.target_group_tags} color="pink" />
                    <TagGroup label="Focus Areas" tags={expert.focus_area_tags} color="green" />
                    <TagGroup label="Modalities" tags={expert.modality_tags} color="orange" />
                    <TagGroup label="Therapeutic Approach" tags={expert.approach_tags} color="cyan" />
                  </div>
                </section>
              )}

              {/* ADHD Information */}
              <section className={`${cardClass} p-6 sm:p-7`}>
                <h2 className={`${headingClass} mb-6`}>
                  <i className="bx bx-brain text-[#8370FE]" />
                  ADHD Information
                </h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {adhdFacts.map((fact) => (
                    <div
                      key={fact.q}
                      className="rounded-2xl border border-[#EBEBF0] dark:border-white/10 bg-[#F8F7FF] dark:bg-white/5 p-4"
                    >
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#676781] dark:text-gray-400">
                        <i className={`bx ${fact.icon} text-[#8370FE]`} />
                        {fact.q}
                      </div>
                      <div className="mt-2 text-lg font-bold text-[#1E1E3A] dark:text-white capitalize">
                        {fact.a ?? "Unknown"}
                      </div>
                    </div>
                  ))}
                </div>

                {(expert.diagnosis_charges || expert.diagnosis_notes) && (
                  <div className="grid sm:grid-cols-2 gap-3 mt-3">
                    <div className="rounded-2xl border border-[#EBEBF0] dark:border-white/10 p-4">
                      <div className="text-[11px] uppercase tracking-wide font-semibold text-gray-500 dark:text-gray-400 mb-1">
                        Diagnosis Charges
                      </div>
                      <div className="text-xl font-bold text-[#1E1E3A] dark:text-white">
                        {expert.diagnosis_charges ? `₹${expert.diagnosis_charges}` : "Not available"}
                      </div>
                    </div>
                    <div className="rounded-2xl border border-[#EBEBF0] dark:border-white/10 p-4">
                      <div className="text-[11px] uppercase tracking-wide font-semibold text-gray-500 dark:text-gray-400 mb-1">
                        Diagnosis Notes
                      </div>
                      <div className="text-sm leading-6 text-[#1E1E3A] dark:text-gray-200">
                        {expert.diagnosis_notes ?? "No additional notes."}
                      </div>
                    </div>
                  </div>
                )}
              </section>

              {/* Community Reviews */}
              <section className={`${cardClass} p-6 sm:p-7`}>
                <div className="flex items-center justify-between mb-6">
                  <h2 className={headingClass}>
                    <i className="bx bx-message-rounded-dots text-[#8370FE]" />
                    Community Reviews
                  </h2>
                  {(expert.reviews?.length ?? 0) > 0 && (
                    <button
                      onClick={() => setShowReviews(true)}
                      className="text-sm text-[#8370FE] font-semibold hover:underline flex items-center gap-1"
                    >
                      View all
                      <i className="bx bx-right-arrow-alt" />
                    </button>
                  )}
                </div>

                <div className="space-y-4">
                  {expert.reviews?.length ? (
                    expert.reviews.slice(0, 3).map((review) => (
                      <div
                        key={review.review_code}
                        className="rounded-2xl border border-[#EBEBF0] dark:border-white/10 bg-[#F8F7FF] dark:bg-white/5 p-5"
                      >
                        <div className="flex justify-between gap-4">
                          <div className="flex gap-3">
                            <div className="w-11 h-11 rounded-full bg-[#8370FE] text-white font-bold flex items-center justify-center shrink-0">
                              {reviewerInitials(review.reviewer_name)}
                            </div>
                            <div>
                              <div className="font-semibold text-[#1E1E3A] dark:text-white">
                                {review.reviewer_name}
                              </div>
                              {review.reviewer_city && (
                                <div className="text-sm text-gray-500 dark:text-gray-400">
                                  {review.reviewer_city}
                                </div>
                              )}
                              {review.is_self_promotion && (
                                <div className="mt-1.5 inline-flex rounded-full bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300 text-xs font-semibold px-2.5 py-0.5">
                                  Self Promotion
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            {renderStars(review.rating)}
                            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1.5">
                              {reviewDate(review.created_at?.toString() || "")}
                            </div>
                          </div>
                        </div>
                        <p className="mt-4 leading-7 text-[#3f3f5a] dark:text-gray-300 whitespace-pre-line">
                          {review.review_text}
                        </p>
                      </div>
                    ))
                  ) : (
                    <div className="rounded-2xl border border-dashed border-[#EBEBF0] dark:border-white/10 p-8 text-center">
                      <i className="bx bx-message-rounded-dots text-3xl text-[#8370FE]" />
                      <p className="mt-2 font-medium text-[#1E1E3A] dark:text-white">
                        No reviews yet
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Be the first to share your experience.
                      </p>
                    </div>
                  )}

                  {(expert.reviews?.length ?? 0) > 3 && (
                    <button
                      onClick={() => setShowReviews(true)}
                      className="w-full rounded-2xl border border-[#8370FE] text-[#8370FE] hover:bg-[#F8F7FF] dark:hover:bg-[#1B1A2F] font-semibold py-3 transition"
                    >
                      Show all {expert.review_count ?? expert.reviews?.length} reviews
                    </button>
                  )}
                </div>
              </section>
            </div>

            {/* ---------- SIDEBAR ---------- */}
            <aside className="space-y-6">
              {/* Contact */}
              {hasContact && (
                <section className={`${cardClass} p-6`}>
                  <h2 className={`${headingClass} mb-5`}>
                    <i className="bx bx-id-card text-[#8370FE]" />
                    Contact
                  </h2>
                  <div className="space-y-4">
                    {expert.contact_number && (
                      <ContactRow icon="bx-phone" label="Phone">
                        {expert.contact_number}
                      </ContactRow>
                    )}
                    {expert.contact_whatsapp && (
                      <ContactRow icon="bxl-whatsapp" iconColor="text-green-600" label="WhatsApp">
                        {expert.contact_whatsapp}
                      </ContactRow>
                    )}
                    {expert.contact_email && (
                      <ContactRow icon="bx-envelope" label="Email">
                        {expert.contact_email}
                      </ContactRow>
                    )}
                    {expert.online_website_url && (
                      <ContactRow icon="bx-globe" label="Website">
                        <a
                          href={expert.online_website_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#8370FE] hover:underline break-all"
                        >
                          {expert.online_website_url}
                        </a>
                      </ContactRow>
                    )}
                  </div>
                </section>
              )}

              {/* Address */}
              {hasAddress && (
                <section className={`${cardClass} p-6`}>
                  <h2 className={`${headingClass} mb-5`}>
                    <i className="bx bx-map text-[#8370FE]" />
                    Practice Address
                  </h2>
                  <div className="text-[#3f3f5a] dark:text-gray-300 space-y-1 leading-6">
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
                      <div className="font-semibold text-[#1E1E3A] dark:text-white pt-1">
                        {expert.city}
                      </div>
                    )}
                  </div>
                </section>
              )}

              {/* Fees */}
              {(fee || expert.charges_notes) && (
                <section className={`${cardClass} p-6`}>
                  <h2 className={`${headingClass} mb-5`}>
                    <i className="bx bx-wallet text-[#8370FE]" />
                    Fees
                  </h2>
                  {fee && (
                    <div className="mb-3">
                      <div className="text-[11px] uppercase tracking-wide font-semibold text-gray-500 dark:text-gray-400">
                        Consultation
                      </div>
                      <div className="text-2xl font-extrabold text-[#1E1E3A] dark:text-white">
                        {fee}
                      </div>
                    </div>
                  )}
                  {expert.charges_notes && (
                    <p className="text-sm leading-6 text-[#676781] dark:text-gray-400">
                      {expert.charges_notes}
                    </p>
                  )}
                </section>
              )}
            </aside>
          </div>
        </div>
      </main>
    </>
  );
}
