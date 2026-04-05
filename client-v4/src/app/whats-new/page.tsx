"use client";

import { useState } from "react";
import ContactSection from "../components/home/ContactSection";

const changelogData = [
  {
    tag: "Release",
    title: "UAT → LIVE (Yes, I Said It!)",
    date: "Feb 20, 2026",
    description:
      "Successfully migrated from User Acceptance Testing to the live production environment. The platform is now officially stable and ready for all users.",
  },
  {
    tag: "Performance",
    title: "Lightning Fast Database",
    date: "Feb 18, 2026",
    description:
      "Optimized our Supabase queries and implemented indexing. Page load times have been reduced by approximately 40%.",
  },
  {
    tag: "Feature",
    title: "Dedicated Expert Profile Pages",
    date: "Feb 15, 2026",
    description:
      "Experts now have their own unique URLs and detailed profile views including specialties, location, and community reviews.",
  },
  {
    tag: "Feature",
    title: "Pagination (Civilized Browsing Has Entered the Chat!)",
    date: "Feb 12, 2026",
    description:
      "No more infinite scrolling lag. We've added clean pagination to the expert directory for better navigation.",
  },
  {
    tag: "Bug Fix",
    title: "Fixed the Expert Cards (They Were Unwell)",
    date: "Feb 10, 2026",
    description:
      "Resolved an issue where card layouts would break on certain Chromium browsers. They are now feeling much better.",
  },
  {
    tag: "Improvement",
    title: "Better Mobile Experience",
    date: "Feb 05, 2026",
    description:
      "Refined the touch targets and navigation for smaller screens. The experience is now buttery smooth on iOS and Android.",
  },
  {
    tag: "Feature",
    title: "Feedback Mechanism (Direct Line to Impulse)",
    date: "Jan 28, 2026",
    description:
      "Added a direct feedback form that pings the team immediately. Your voice now goes straight to the devs.",
  },
];

export default function WhatsNewPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#F8F7FF] dark:bg-[#0a0918] font-sans selection:bg-[#8370FE]/30">
      <main>
        {/* --- HERO SECTION: Distinct Purple Background --- */}
        <section className="pt-32 pb-20 bg-[#8370FE] dark:bg-[#6B5FE4]/20 relative overflow-hidden">
          {/* Subtle Glow Effect */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-from)_0%,_transparent_70%)] from-white/10 to-transparent pointer-events-none"></div>

          <div className="container mx-auto px-6 text-center relative z-10">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md text-3xl mb-5 border border-white/20">
              🚀
            </div>
            <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white mb-3">
              What's New
            </h1>
            <p className="text-[16px] text-white/80 max-w-xl mx-auto mb-8">
              See what's changed, fixed and improved.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="px-4 py-1.5 bg-white text-[#8370FE] text-[14px] font-bold rounded-xl shadow-lg shadow-black/10">
                v4.0.0
              </span>
              <span className="px-4 py-1.5 bg-white/10 text-white text-[14px] font-bold rounded-xl border border-white/20 backdrop-blur-sm">
                Released: April 05, 2026
              </span>
            </div>
          </div>
        </section>

        {/* --- CONTENT SECTION: Standard Background --- */}
        <section className="py-16 -mt-10 relative z-20">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto space-y-4">
              {changelogData.map((item, index) => (
                <div
                  key={index}
                  className={`group bg-white dark:bg-white/5 border transition-all duration-300 rounded-[2rem] overflow-hidden ${
                    openIndex === index
                      ? "border-[#8370FE] shadow-xl shadow-[#8370FE]/10 translate-y-[-2px]"
                      : "border-[#E8E6FF] dark:border-white/10"
                  }`}
                >
                  <button
                    onClick={() =>
                      setOpenIndex(openIndex === index ? null : index)
                    }
                    className="w-full flex items-center justify-between p-6 text-left outline-none"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      <div className="flex">
                        <span className="px-3 py-1 bg-[#F4F3FF] dark:bg-[#8370FE]/15 text-[#8370FE] text-[11px] font-bold uppercase rounded-full border border-[#E0DCFF] dark:border-[#8370FE]/30">
                          {item.tag}
                        </span>
                      </div>
                      <h3 className="text-[18px] font-black text-[#1E1E3A] dark:text-white leading-tight">
                        {item.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="hidden md:block text-[13px] font-bold text-[#9898A6] dark:text-gray-500">
                        {item.date}
                      </span>
                      <i
                        className={`bx bx-chevron-down text-2xl text-[#9898A6] transition-transform duration-300 ${
                          openIndex === index ? "rotate-180 text-[#8370FE]" : ""
                        }`}
                      ></i>
                    </div>
                  </button>

                  <div
                    className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                      openIndex === index
                        ? "max-h-60 pb-8 opacity-100"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="pt-4 border-t border-[#E8E6FF] dark:border-white/10">
                      <p className="text-[15px] leading-relaxed text-[#676781] dark:text-gray-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Feedback/Contact Section */}
        <ContactSection />
      </main>
    </div>
  );
}
