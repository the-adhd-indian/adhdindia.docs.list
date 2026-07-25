"use client";

import Link from "next/link";

const funApps = [
  {
    emoji: "🧠",
    title: "Dopamenu",
    desc: "12-Hour Recharge Menu – No-pressure self-care choices.",
    slug: "dopamenu",
  },
  {
    emoji: "📋",
    title: "Backlog Buster",
    desc: "Break your task backlog into time-boxed challenges with leaderboard.",
    slug: "backlog-buster",
  },
  {
    emoji: "🍎",
    title: "Earn Your Rest",
    desc: "Grid-style Pomodoro + Rest Tracker + Device-Free time bonuses.",
    slug: "earn-your-rest",
  },
  {
    emoji: "🚀",
    title: "Asteroid Defender",
    desc: "Gamified asteroid-blasting task completion with timer and lives.",
    slug: "asteroid-defender",
  },
  {
    emoji: "⚖️",
    title: "Work-Life Balance",
    desc: "Balance work and rest with gamified streaks and dynamic theme toggling.",
    slug: "work-life-balance",
  },
];

export default function AdhdFunPage() {
  return (
    <div className="min-h-screen bg-[#F8F7FF] dark:bg-[#0a0918] font-sans selection:bg-[#8370FE]/30">
      <main>
        {/* --- HERO SECTION: Consistent Purple Background, Smaller Height --- */}
        <section className="pt-28 pb-16 bg-[#8370FE] dark:bg-[#6B5FE4]/20 relative overflow-hidden">
          {/* Subtle Glow Effect */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-from)_0%,_transparent_70%)] from-white/10 to-transparent pointer-events-none"></div>
          
          <div className="container mx-auto px-6 text-center relative z-10">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md text-2xl mb-4 border border-white/20">
              ✨
            </div>
            <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white mb-2">
              ADHD Fun Apps!
            </h1>
            <p className="text-[16px] text-white/80 max-w-xl mx-auto">
              Tiny Apps that are fun and help with productivity!
            </p>
          </div>
        </section>

        {/* --- CONTENT SECTION --- */}
        <section className="py-12 -mt-8 relative z-20">
          <div className="container mx-auto px-6">
            
            {/* Contribution Alert Box - Matches v4 Design Rules */}
            <div className="max-w-3xl mx-auto mb-16 p-8 bg-white dark:bg-[#8370FE]/10 border-2 border-dashed border-[#D4CFFF] dark:border-[#8370FE]/30 rounded-[2rem] text-center shadow-sm">
              <i className="bx bxs-heart text-[#8370FE] text-2xl mb-3 block animate-pulse"></i>
              <p className="text-[15px] text-[#676781] dark:text-gray-300 leading-relaxed">
                These adorable mini-apps were lovingly crafted by{" "}
                <span className="px-2 py-0.5 bg-[#8370FE] text-white font-bold rounded-md">KneadyKat 🐱</span>
              </p>
              <p className="text-[13px] italic text-[#9898A6] dark:text-gray-500 mt-1">
                *probably while hyperfocusing at 3 AM with 47 browser tabs open*
              </p>
              <p className="text-[15px] text-[#676781] dark:text-gray-300 mt-4">
                Big thanks for sharing these productivity gems! 💜 <br />
                Want to share yours? Head to the{" "}
                <Link href="/#contact-section" className="text-[#8370FE] font-bold hover:underline">
                  Contact Section
                </Link>
              </p>
            </div>

            {/* Apps Grid - 3 Columns on Desktop */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-12">
              {funApps.map((app, index) => (
                <div
                  key={index}
                  className="group bg-white dark:bg-white/5 border border-[#E8E6FF] dark:border-white/10 rounded-[2rem] p-8 hover:border-[#8370FE] hover:shadow-2xl hover:shadow-[#8370FE]/10 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-4xl mb-5 group-hover:scale-110 transition-transform duration-300 inline-block">
                      {app.emoji}
                    </div>
                    {/* Title - Exactly 18px font-black */}
                    <h3 className="text-[18px] font-black text-[#1E1E3A] dark:text-white mb-3">
                      {app.title}
                    </h3>
                    <p className="text-[14px] text-[#676781] dark:text-gray-400 mb-8 leading-relaxed">
                      {app.desc}
                    </p>
                  </div>
                  
                  <Link 
                    href={`/adhd-fun/${app.slug}`}
                    className="inline-flex items-center justify-center w-full px-6 py-3 bg-[#1E1E3A] dark:bg-white/10 text-white font-bold rounded-xl hover:bg-[#8370FE] hover:-translate-y-0.5 shadow-md hover:shadow-[#8370FE]/20 transition-all active:scale-95"
                  >
                    Open App
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Feedback Section (Imported Component) */}
      </main>
    </div>
  );
}