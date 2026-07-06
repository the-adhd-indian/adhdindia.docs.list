"use client";

import AddExpertModal from "../experts/AddExpertModal";
import { useState, useEffect } from "react";

const professions = [
  { value: "any", label: "Any" },
  { value: "psychiatrist", label: "Psychiatrist" },
  { value: "therapist", label: "Therapist" },
  { value: "coach", label: "Coach" },
];

const modes = [
  { value: "any", label: "Any" },
  { value: "online", label: "Online" },
  { value: "offline", label: "Offline" },
];

const popularTags = [
  { label: "Mumbai Psychiatrists", city: "Mumbai", profession: "psychiatrist" },
  {
    label: "Online Therapy",
    city: "",
    profession: "therapist",
    mode: "online",
  },
  { label: "Delhi Psychologists", city: "Delhi", profession: "psychologist" },
  { label: "ADHD Specialists", city: "", profession: "psychiatrist" },
];

type Props = {
  onSearch: (filters: {
    city: string;
    profession: string;
    mode: string;
  }) => void;
};

export default function FindExpert({ onSearch }: Props) {
  const [city, setCity] = useState("");
  const [profession, setProfession] = useState("any");
  const [mode, setMode] = useState("any");
  const [showWarning, setShowWarning] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [filters, setFilters] = useState({
    cities: [] as string[],
    professions: [] as { value: string; label: string }[],
    modes: [] as { value: string; label: string }[],
  });

  useEffect(() => {
    fetch(`/api/experts/filters`)
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setFilters(data.data);
      })
      .catch(() => {});
  }, []);

  const handleSearch = () => {
    if (!city || !profession) {
      setShowWarning(true);
      return;
    }
    setShowWarning(false);
    onSearch({ city, profession, mode }); // ← call parent

  };

  const applyTag = (tag: (typeof popularTags)[0]) => {
    if (tag.city) setCity(tag.city);
    if (tag.profession) setProfession(tag.profession);
    if (tag.mode) setMode(tag.mode);
    setShowWarning(false);
  };

  return (
    <section
      className="bg-[#F8F7FF] dark:bg-[#0a0918] py-12 border-b border-[#EAE8FF] dark:border-white/5"
      id="search-section"
    >
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-white dark:bg-white/10 shadow-sm text-3xl mb-5 border border-[#E8E6FF] dark:border-white/10">
            🔎
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#1E1E3A] dark:text-white mb-3">
            Find Your Expert
          </h2>
          <p className="text-[#676781] dark:text-gray-400 text-[16px]">
            The nearest experts, just a filter away
          </p>
        </div>

        {/* Filter card */}
        <div className="max-w-5xl mx-auto bg-white dark:bg-white/5 border border-[#E8E6FF] dark:border-white/10 rounded-3xl p-8 shadow-md shadow-[#8370FE]/5">
          {/* Dropdowns row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-5 items-end">
            {/* City */}
            <div className="flex flex-col gap-2 lg:col-span-1">
              <label className="flex items-center gap-1.5 text-[13px] font-bold text-[#676781] dark:text-gray-400 uppercase tracking-wide">
                <i className="bx bx-buildings text-[#8370FE]" />
                City
              </label>
              <div className="relative">
                <select
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value);
                    setShowWarning(false);
                  }}
                  className="w-full px-4 py-3 bg-[#F8F7FF] dark:bg-white/8 border border-[#E8E6FF] dark:border-white/15 rounded-2xl text-[14px] font-medium text-[#1E1E3A] dark:text-white focus:outline-none focus:border-[#8370FE] focus:ring-2 focus:ring-[#8370FE]/20 transition-all appearance-none cursor-pointer"
                  required
                >
                  <option value="" disabled>
                    Which city?
                  </option>
                  {filters.cities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <i className="bx bx-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-[#8370FE] pointer-events-none text-lg" />
              </div>
            </div>

            {/* Profession */}
            <div className="flex flex-col gap-2 lg:col-span-1">
              <label className="flex items-center gap-1.5 text-[13px] font-bold text-[#676781] dark:text-gray-400 uppercase tracking-wide">
                <i className="bx bx-user-voice text-[#8370FE]" />
                Type
              </label>
              <div className="relative">
                <select
                  value={profession}
                  onChange={(e) => {
                    setProfession(e.target.value);
                    setShowWarning(false);
                  }}
                  className="w-full px-4 py-3 bg-[#F8F7FF] dark:bg-white/8 border border-[#E8E6FF] dark:border-white/15 rounded-2xl text-[14px] font-medium text-[#1E1E3A] dark:text-white focus:outline-none focus:border-[#8370FE] focus:ring-2 focus:ring-[#8370FE]/20 transition-all appearance-none cursor-pointer"
                >
                  <option value="" disabled>
                    A therapist or a doctor?
                  </option>
                  {filters.professions.map((p) => (
                    <option key={p.value} value={p.value}>
                      {p.label}
                    </option>
                  ))}
                </select>
                <i className="bx bx-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-[#8370FE] pointer-events-none text-lg" />
              </div>
            </div>

            {/* Mode */}
            <div className="flex flex-col gap-2 lg:col-span-1">
              <label className="flex items-center gap-1.5 text-[13px] font-bold text-[#676781] dark:text-gray-400 uppercase tracking-wide">
                <i className="bx bx-laptop text-[#8370FE]" />
                Mode
              </label>
              <div className="relative">
                <select
                  value={mode}
                  onChange={(e) => setMode(e.target.value)}
                  className="w-full px-4 py-3 bg-[#F8F7FF] dark:bg-white/8 border border-[#E8E6FF] dark:border-white/15 rounded-2xl text-[14px] font-medium text-[#1E1E3A] dark:text-white focus:outline-none focus:border-[#8370FE] focus:ring-2 focus:ring-[#8370FE]/20 transition-all appearance-none cursor-pointer"
                >
                  <option value="" disabled>
                    Online or Offline?
                  </option>
                  {filters.modes.map((m) => (
                    <option key={m.value} value={m.value}>
                      {m.label}
                    </option>
                  ))}
                </select>
                <i className="bx bx-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-[#8370FE] pointer-events-none text-lg" />
              </div>
            </div>

            {/* Search button */}
            <div className="flex flex-col gap-2 lg:col-span-1">
              <label className="text-[13px] font-bold text-transparent uppercase tracking-wide select-none">
                &nbsp;
              </label>
              <button
                onClick={handleSearch}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-[#8370FE] hover:bg-[#6B5FE4] text-white text-[15px] font-bold rounded-2xl shadow-lg shadow-[#8370FE]/25 hover:shadow-xl hover:shadow-[#8370FE]/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                <i className="bx bx-search-alt text-lg" />
                Search
              </button>
            </div>
          </div>

          {/* Popular tags */}
          <div className="flex items-center gap-3 mt-6 flex-wrap">
            <span className="text-[13px] font-bold text-[#9898A6] dark:text-gray-500">
              Popular:
            </span>
            {popularTags.map((tag) => (
              <button
                key={tag.label}
                onClick={() => applyTag(tag)}
                className="px-3.5 py-1.5 text-[13px] font-semibold text-[#8370FE] dark:text-[#a394ff] bg-[#F4F3FF] dark:bg-[#8370FE]/15 hover:bg-[#8370FE] hover:text-white rounded-full border border-[#E0DCFF] dark:border-[#8370FE]/30 transition-all duration-150"
              >
                {tag.label}
              </button>
            ))}
          </div>

          {/* Warning */}
          {showWarning && (
            <div className="mt-5 flex items-center gap-2 text-[13.5px] font-medium text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-400/10 border border-amber-200 dark:border-amber-400/20 rounded-2xl px-4 py-3">
              <i className="bx bx-confused text-lg shrink-0" />
              Can you pick a city and type of professional?
            </div>
          )}
        </div>

        {/* Helper text */}
        <div className="text-center mt-6">
          <p className="text-[13.5px] text-[#9898A6] dark:text-gray-500">
            <i className="bx bx-bulb text-[#8370FE] mr-1.5" />
            Know a great ADHD-friendly doctor or therapist?{" "}
            <button
              onClick={() => setModalOpen(true)}
              className="text-[#8370FE] hover:underline font-semibold"
            >
              Add them to our list
            </button>
          </p>
        </div>
      </div>

      <AddExpertModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}
