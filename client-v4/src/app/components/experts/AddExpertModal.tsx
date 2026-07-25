"use client";

import { useState } from "react";
import Step1BasicInfo from "./steps/Step1BasicInfo";
import Step2Contact from "./steps/Step2Contact";
import Step3Consultation from "./steps/Step3Consultation";
import Step4ADHDInfo from "./steps/Step4ADHDInfo";
import Step5Experience from "./steps/Step5Experience";
import { useAuth } from "@/context/AuthContext";

const STEPS = [
  "Basic Info",
  "Contact",
  "Consultation",
  "ADHD Info",
  "Experience",
];

const INITIAL_FORM = {
  submitter_name: "",
  name: "",
  profession: "",
  city: "",
  state: "",
  mode: "",
  avatar_color: "#8370FE",
  contact: {
    phone: "",
    email: "",
    whatsapp: "",
    website: "",
    address: "",
    platform: "",
  },
  consultation: {
    fee: "",
    diagnosis_fee: "",
    online_platforms: [],
    online_notes: "",
    inperson_notes: "",
  },
  adhd_info: {
    diagnosis_type: "",
    stimulants_type: "",
    prev_diagnosis_type: "",
    is_adult_specialist: "",
    diagnosis_notes: "",
  },
  professional_info: {
    target_groups: [],
    focus_areas: [],
    modality: [],
    approach: [],
  },
  experience: "",
};

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export default function AddExpertModal({ isOpen, onClose }: Props) {
  const [step, setStep] = useState(1);
  const { isLoggedIn, user } = useAuth();
  const [form, setForm] = useState(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const updateForm = (section: string, data: any) => {
    if (section === "root") {
      setForm((prev) => ({ ...prev, ...data }));
    } else {
      setForm((prev: any) => ({
        ...prev,
        [section]: { ...prev[section], ...data },
      }));
    }
  };

  const handleNext = () => setStep((s) => Math.min(s + 1, STEPS.length));
  const handleBack = () => setStep((s) => Math.max(s - 1, 1));

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/experts/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setSubmitted(true);
    } catch (err: any) {
      setError(err.message ?? "Something went wrong!");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setStep(1);
    setForm(INITIAL_FORM);
    setSubmitted(false);
    setError("");
    onClose();
  };

  if (!isOpen) return null;

  const progress = (step / STEPS.length) * 100;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-lg bg-white dark:bg-[#0d0b1e] rounded-3xl shadow-2xl shadow-black/20 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-[#E8E6FF] dark:border-white/10 shrink-0">
          <div>
            <h2 className="text-[17px] font-extrabold text-[#1E1E3A] dark:text-white">
              Add an ADHD-Friendly Expert
            </h2>
            {!submitted && (
              <p className="text-[12.5px] text-[#9898A6] dark:text-gray-500 mt-0.5">
                Step {step} of {STEPS.length} — {STEPS[step - 1]}
              </p>
            )}
          </div>
          <button
            onClick={handleClose}
            className="w-8 h-8 flex items-center justify-center rounded-xl text-[#9898A6] hover:text-[#1E1E3A] dark:hover:text-white hover:bg-[#F4F3FF] dark:hover:bg-white/10 transition-all cursor-pointer"
          >
            <i className="bx bx-x text-xl" />
          </button>
        </div>

        {/* Progress bar */}
        {!submitted && (
          <div className="px-6 pt-3 shrink-0">
            <div className="flex gap-1.5 mb-1">
              {STEPS.map((s, i) => (
                <div
                  key={s}
                  className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                    i + 1 <= step
                      ? "bg-[#8370FE]"
                      : "bg-[#E8E6FF] dark:bg-white/10"
                  }`}
                />
              ))}
            </div>
            <div className="flex justify-between">
              {STEPS.map((s, i) => (
                <span
                  key={s}
                  className={`text-[10px] font-semibold transition-all ${
                    i + 1 === step
                      ? "text-[#8370FE]"
                      : "text-[#9898A6] dark:text-gray-600"
                  }`}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {!isLoggedIn ? (
            <div className="flex flex-col items-center py-10 text-center">
              <div className="text-4xl mb-3">🔐</div>
              <h3 className="text-[16px] font-bold text-[#1E1E3A] dark:text-white mb-2">
                Login required
              </h3>
              <p className="text-[13.5px] text-[#676781] dark:text-gray-400 mb-5">
                Please login to submit an expert!
              </p>
              <button
                onClick={handleClose}
                className="px-6 py-2.5 bg-[#8370FE] text-white font-bold rounded-full"
              >
                Close & Login
              </button>
            </div>
          ) : submitted ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-400/15 flex items-center justify-center text-3xl mb-4">
                🎉
              </div>
              <h3 className="text-xl font-extrabold text-[#1E1E3A] dark:text-white mb-2">
                Thank you!
              </h3>
              <p className="text-[14px] text-[#676781] dark:text-gray-400 max-w-xs mb-6">
                The expert has been submitted and will be reviewed by our team
                before listing.
              </p>
              <button
                onClick={handleClose}
                className="px-6 py-2.5 bg-[#8370FE] hover:bg-[#6B5FE4] text-white text-[14px] font-bold rounded-full transition-all cursor-pointer"
              >
                Back to Search
              </button>
            </div>
          ) : (
            <>
              {step === 1 && (
                <Step1BasicInfo
                  data={form}
                  onChange={(d: any) => updateForm("root", d)}
                />
              )}
              {step === 2 && (
                <Step2Contact
                  data={form.contact}
                  onChange={(d: any) => updateForm("contact", d)}
                />
              )}
              {step === 3 && (
                <Step3Consultation
                  data={form.consultation}
                  onChange={(d: any) => updateForm("consultation", d)}
                  mode={form.mode}
                />
              )}
              {step === 4 && (
                <Step4ADHDInfo
                  data={form.adhd_info}
                  onChange={(d: any) => updateForm("adhd_info", d)}
                />
              )}
              {step === 5 && (
                <Step5Experience
                  data={form}
                  onChange={(d: any) => updateForm("root", d)}
                />
              )}

              {error && (
                <div className="mt-4 flex items-center gap-2 px-4 py-3 bg-red-50 dark:bg-red-400/10 border border-red-200 dark:border-red-400/20 rounded-xl text-[13px] font-medium text-red-600 dark:text-red-400">
                  <i className="bx bx-error-circle text-base shrink-0" />
                  {error}
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        {!submitted && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-[#E8E6FF] dark:border-white/10 shrink-0">
            <button
              onClick={handleBack}
              disabled={step === 1}
              className="flex items-center gap-1.5 px-4 py-2.5 text-[13.5px] font-bold text-[#676781] dark:text-gray-400 hover:text-[#8370FE] disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
            >
              <i className="bx bx-arrow-back" />
              Back
            </button>

            {step < STEPS.length ? (
              <button
                onClick={handleNext}
                className="flex items-center gap-1.5 px-6 py-2.5 bg-[#8370FE] hover:bg-[#6B5FE4] text-white text-[13.5px] font-bold rounded-full shadow-md shadow-[#8370FE]/25 hover:-translate-y-px transition-all duration-150 cursor-pointer"
              >
                Next
                <i className="bx bx-right-arrow-alt text-lg" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="flex items-center gap-1.5 px-6 py-2.5 bg-[#8370FE] hover:bg-[#6B5FE4] disabled:opacity-60 disabled:cursor-not-allowed text-white text-[13.5px] font-bold rounded-full shadow-md shadow-[#8370FE]/25 hover:-translate-y-px transition-all duration-150 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <i className="bx bx-check text-lg" />
                    Submit
                  </>
                )}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
