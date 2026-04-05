"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AddReviewModal from "../../components/experts/AddReviewModal";

type Props = { slug: string };

type Expert = {
  id: string;
  name: string;
  slug: string;
  profession: string;
  city: string;
  state: string;
  mode: string;
  avatar_color: string;
  review_count: number;
  diagnosis_type: string;
  stimulants_type: string;
  prev_diagnosis_type: string;
  is_adult_specialist: string;
  contact: {
    phone?: string;
    email?: string;
    whatsapp?: string;
    website?: string;
    address?: string;
    platform?: string;
  };
  consultation: {
    fee?: string;
    diagnosis_fee?: string;
    online_notes?: string;
    inperson_notes?: string;
  };
  adhd_info: {
    diagnosis_notes?: string;
  };
  professional_info: {
    target_groups?: string[];
    focus_areas?: string[];
    modality?: string[];
    approach?: string[];
  };
  reviews: {
    id: string;
    username: string;
    rating: number;
    review: string;
    city?: string;
    created_at: string;
  }[];
};

const InfoRow = ({ label, value }: { label: string; value?: string }) => (
  <div className="flex flex-col gap-0.5">
    <span className="text-[11px] font-bold text-[#9898A6] dark:text-gray-500 uppercase tracking-wide">
      {label}
    </span>
    <span className="text-[14px] text-[#1E1E3A] dark:text-white font-medium">
      {value || "Not provided"}
    </span>
  </div>
);

const TagList = ({ items }: { items?: string[] }) => (
  <div className="flex flex-wrap gap-2">
    {items && items.length > 0 ? (
      items.map((item) => (
        <span
          key={item}
          className="px-3 py-1 bg-[#F4F3FF] dark:bg-[#8370FE]/15 text-[#8370FE] text-[12px] font-semibold rounded-full border border-[#E0DCFF] dark:border-[#8370FE]/30"
        >
          {item}
        </span>
      ))
    ) : (
      <span className="text-[13px] text-[#9898A6]">Not provided</span>
    )}
  </div>
);

const ADHDAnswer = ({
  question,
  answer,
}: {
  question: string;
  answer?: string;
}) => {
  const formatAnswer = (key?: string) => {
    const map: Record<string, string> = {
      standardised: "Yes, conducts standardised tests",
      provisional: "Yes, provisional diagnosis only",
      none: "No",
      unknown: "Unknown",
      online: "Yes, prescribes online",
      inperson_only: "Yes, in-person visits only",
      no: "No",
      all: "Yes, accepts all previous diagnoses",
      standardised_only: "Yes, standardised test reports only",
      yes: "Yes",
    };
    return map[key || ""] || key || "Unknown";
  };

  return (
    <div className="flex flex-col gap-1.5">
      <div className="px-3 py-2 bg-[#8370FE] rounded-xl">
        <p className="text-[12px] font-bold text-white">{question}</p>
      </div>
      <p className="text-[13px] text-[#676781] dark:text-gray-400 px-1">
        {formatAnswer(answer)}
      </p>
    </div>
  );
};

export default function ExpertPage({ slug }: Props) {
  const [expert, setExpert] = useState<Expert | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/experts/${slug}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setExpert(data.data);
        else setNotFound(true);
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F7FF] dark:bg-[#0a0918]">
        <div className="w-10 h-10 border-4 border-[#8370FE]/30 border-t-[#8370FE] rounded-full animate-spin" />
      </div>
    );

  if (notFound || !expert)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8F7FF] dark:bg-[#0a0918] gap-4">
        <div className="text-6xl">😕</div>
        <h1 className="text-2xl font-bold text-[#1E1E3A] dark:text-white">
          Expert not found
        </h1>
        <Link href="/" className="text-[#8370FE] hover:underline font-semibold">
          Back to Search
        </Link>
      </div>
    );

  return (
    <div className="min-h-screen bg-[#F8F7FF] dark:bg-[#0a0918] py-8">
      <div className="container mx-auto px-6 max-w-3xl">
        {/* Back button */}
        <Link
          href="/#search-section"
          className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#676781] dark:text-gray-400 hover:text-[#8370FE] mb-6 transition-colors"
        >
          <i className="bx bx-arrow-back" />
          Back to Search
        </Link>

        {/* Main card */}
        <div className="bg-white dark:bg-white/5 border border-[#E8E6FF] dark:border-white/10 rounded-3xl p-6 mb-5">
          {/* Header */}
          <div className="flex items-start justify-between mb-5 pb-5 border-b border-[#E8E6FF] dark:border-white/10">
            <div className="flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-bold shrink-0"
                style={{ backgroundColor: expert.avatar_color || "#8370FE" }}
              >
                {expert.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)}
              </div>
              <div>
                <h1 className="text-[22px] font-extrabold text-[#1E1E3A] dark:text-white">
                  {expert.name}
                </h1>
                <p className="text-[14px] text-[#676781] dark:text-gray-400 capitalize">
                  {expert.profession}
                </p>
                <div className="flex items-center gap-1.5 mt-1.5">
                  <i className="bx bxs-star text-[#FFB800] text-sm" />
                  <span className="text-[13px] font-semibold text-[#676781] dark:text-gray-400">
                    {expert.review_count}{" "}
                    {expert.review_count === 1 ? "Review" : "Reviews"}
                  </span>
                </div>
              </div>
            </div>

            {/* Mode badges */}
            <div className="flex gap-2 shrink-0">
              {(expert.mode === "online" || expert.mode === "both") && (
                <span className="px-3 py-1.5 bg-green-500 text-white text-[12px] font-bold rounded-full uppercase tracking-wide">
                  Online
                </span>
              )}
              {(expert.mode === "offline" || expert.mode === "both") && (
                <span className="px-3 py-1.5 bg-blue-500 text-white text-[12px] font-bold rounded-full uppercase tracking-wide">
                  Offline
                </span>
              )}
            </div>
          </div>

          {/* Professional role */}
          {expert.professional_info?.focus_areas?.length > 0 && (
            <div className="mb-5 pb-5 border-b border-[#E8E6FF] dark:border-white/10">
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <p className="text-[11px] font-bold text-[#9898A6] uppercase tracking-wide mb-2">
                    Professional Role
                  </p>
                  <TagList items={[expert.profession]} />
                </div>
                {expert.professional_info?.target_groups?.length > 0 && (
                  <div>
                    <p className="text-[11px] font-bold text-[#9898A6] uppercase tracking-wide mb-2">
                      Target Groups
                    </p>
                    <TagList items={expert.professional_info.target_groups} />
                  </div>
                )}
                {expert.professional_info?.focus_areas?.length > 0 && (
                  <div>
                    <p className="text-[11px] font-bold text-[#9898A6] uppercase tracking-wide mb-2">
                      Focus Areas
                    </p>
                    <TagList items={expert.professional_info.focus_areas} />
                  </div>
                )}
                {expert.professional_info?.modality?.length > 0 && (
                  <div>
                    <p className="text-[11px] font-bold text-[#9898A6] uppercase tracking-wide mb-2">
                      Modality
                    </p>
                    <TagList items={expert.professional_info.modality} />
                  </div>
                )}
                {expert.professional_info?.approach?.length > 0 && (
                  <div className="col-span-2">
                    <p className="text-[11px] font-bold text-[#9898A6] uppercase tracking-wide mb-2">
                      Approach
                    </p>
                    <TagList items={expert.professional_info.approach} />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Contact Details */}
          <div className="mb-5 pb-5 border-b border-[#E8E6FF] dark:border-white/10">
            <div className="flex items-center gap-2 mb-4">
              <i className="bx bx-phone text-[#8370FE] text-lg" />
              <h2 className="text-[15px] font-extrabold text-[#1E1E3A] dark:text-white">
                Contact Details
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-5">
              <InfoRow label="Phone" value={expert.contact?.phone} />
              <InfoRow label="Email" value={expert.contact?.email} />
              <InfoRow label="WhatsApp" value={expert.contact?.whatsapp} />
              <InfoRow label="Website" value={expert.contact?.website} />
              <div className="col-span-2">
                <InfoRow label="Address" value={expert.contact?.address} />
              </div>
              <InfoRow label="City" value={expert.city} />
              <InfoRow label="State" value={expert.state} />
            </div>
          </div>

          {/* Consultation Details */}
          <div className="mb-5 pb-5 border-b border-[#E8E6FF] dark:border-white/10">
            <div className="flex items-center gap-2 mb-4">
              <i className="bx bx-calendar text-[#8370FE] text-lg" />
              <h2 className="text-[15px] font-extrabold text-[#1E1E3A] dark:text-white">
                Consultation Details
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-5 mb-4">
              <InfoRow
                label="Consultation Fee"
                value={expert.consultation?.fee}
              />
              <InfoRow
                label="Diagnosis Fee"
                value={expert.consultation?.diagnosis_fee}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              {(expert.mode === "online" || expert.mode === "both") && (
                <div className="bg-[#F8F7FF] dark:bg-white/5 border border-[#E8E6FF] dark:border-white/10 rounded-2xl p-4">
                  <div className="flex items-center gap-1.5 mb-2">
                    <i className="bx bx-video text-[#8370FE] text-sm" />
                    <p className="text-[12px] font-bold text-[#1E1E3A] dark:text-white">
                      Online Consultation
                    </p>
                  </div>
                  {expert.contact?.platform && (
                    <div className="mb-2">
                      <p className="text-[11px] text-[#9898A6] mb-1">
                        Platform
                      </p>
                      <span className="px-2.5 py-1 bg-[#8370FE] text-white text-[12px] font-semibold rounded-full">
                        {expert.contact.platform}
                      </span>
                    </div>
                  )}
                  {expert.consultation?.online_notes && (
                    <p className="text-[12.5px] text-[#676781] dark:text-gray-400">
                      {expert.consultation.online_notes}
                    </p>
                  )}
                </div>
              )}
              {(expert.mode === "offline" || expert.mode === "both") && (
                <div className="bg-[#F8F7FF] dark:bg-white/5 border border-[#E8E6FF] dark:border-white/10 rounded-2xl p-4">
                  <div className="flex items-center gap-1.5 mb-2">
                    <i className="bx bx-building text-[#8370FE] text-sm" />
                    <p className="text-[12px] font-bold text-[#1E1E3A] dark:text-white">
                      In-Person Consultation
                    </p>
                  </div>
                  {expert.consultation?.inperson_notes && (
                    <p className="text-[12.5px] text-[#676781] dark:text-gray-400">
                      {expert.consultation.inperson_notes}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* ADHD Diagnosis */}
          <div className="mb-5 pb-5 border-b border-[#E8E6FF] dark:border-white/10">
            <div className="flex items-center gap-2 mb-4">
              <i className="bx bx-brain text-[#8370FE] text-lg" />
              <h2 className="text-[15px] font-extrabold text-[#1E1E3A] dark:text-white">
                ADHD Diagnosis Information
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <ADHDAnswer
                question="Do they diagnose ADHD?"
                answer={expert.diagnosis_type}
              />
              <ADHDAnswer
                question="Do they prescribe stimulants?"
                answer={expert.stimulants_type}
              />
              <ADHDAnswer
                question="Do they accept previous diagnosis?"
                answer={expert.prev_diagnosis_type}
              />
              <ADHDAnswer
                question="Are they an ADHD specialist?"
                answer={expert.is_adult_specialist}
              />
            </div>
            {expert.adhd_info?.diagnosis_notes && (
              <div className="mt-4">
                <p className="text-[11px] font-bold text-[#9898A6] uppercase tracking-wide mb-1">
                  Diagnosis Notes
                </p>
                <p className="text-[13px] text-[#676781] dark:text-gray-400">
                  {expert.adhd_info.diagnosis_notes}
                </p>
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="grid grid-cols-3 gap-3">
            <button className="flex items-center justify-center gap-2 py-3 bg-[#8370FE] hover:bg-[#6B5FE4] text-white text-[13.5px] font-bold rounded-2xl transition-all cursor-pointer">
              <i className="bx bx-info-circle" />
              More Info
            </button>
            <button
              onClick={() => setReviewModalOpen(true)}
              className="flex items-center justify-center gap-2 py-3 bg-[#ff7a33] hover:bg-[#e86820] text-white text-[13.5px] font-bold rounded-2xl transition-all cursor-pointer"
            >
              <i className="bx bx-star" />
              Add Review
            </button>
            <button className="flex items-center justify-center gap-2 py-3 border-2 border-[#E8E6FF] dark:border-white/15 text-[#676781] dark:text-gray-400 hover:border-[#8370FE] hover:text-[#8370FE] text-[13.5px] font-bold rounded-2xl transition-all cursor-pointer">
              <i className="bx bx-edit" />
              Update Info
            </button>
          </div>
        </div>

        {/* Reviews section */}
        <div className="bg-white dark:bg-white/5 border border-[#E8E6FF] dark:border-white/10 rounded-3xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-[18px] font-extrabold text-[#1E1E3A] dark:text-white">
              Reviews
            </h2>
            <span className="px-3 py-1 text-[13px] font-semibold text-[#8370FE] bg-[#F4F3FF] dark:bg-[#8370FE]/15 border border-[#E0DCFF] dark:border-[#8370FE]/30 rounded-full">
              {expert.review_count} Reviews
            </span>
          </div>

          {expert.review_count === 0 || expert.reviews?.length === 0 ? (
            <div className="flex flex-col items-center py-10 text-center">
              <div className="text-4xl mb-3">💬</div>
              <h3 className="text-[15px] font-bold text-[#1E1E3A] dark:text-white mb-1">
                No reviews yet
              </h3>
              <p className="text-[13px] text-[#676781] dark:text-gray-400">
                Be the first to share your experience!
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              {expert.reviews?.map((r) => (
                <div
                  key={r.id}
                  className="flex gap-4 pb-5 border-b border-[#E8E6FF] dark:border-white/10 last:border-0 last:pb-0"
                >
                  <div className="w-10 h-10 rounded-full bg-[#8370FE] flex items-center justify-center text-white text-[13px] font-bold shrink-0">
                    {r.username.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1 flex-wrap gap-2">
                      <p className="text-[13.5px] font-bold text-[#1E1E3A] dark:text-white">
                        {r.username} says:
                      </p>
                      <div className="flex items-center gap-3">
                        <div className="flex">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <i
                              key={s}
                              className={`bx text-xs ${s <= r.rating ? "bxs-star text-[#FFB800]" : "bx-star text-[#D0CEFF]"}`}
                            />
                          ))}
                        </div>
                        {r.city && (
                          <span className="text-[12px] text-[#9898A6]">
                            {r.city}
                          </span>
                        )}
                        <span className="text-[12px] text-[#9898A6]">
                          {new Date(r.created_at).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                    </div>
                    <p className="text-[13.5px] text-[#676781] dark:text-gray-400 leading-relaxed">
                      <span className="text-[#8370FE] text-lg mr-1">"</span>
                      {r.review}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <AddReviewModal
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        expertId={expert.id}
        expertName={expert.name}
      />
    </div>
  );
}
