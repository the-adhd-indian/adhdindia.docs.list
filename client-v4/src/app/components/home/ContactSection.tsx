"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const avatars = [
  "/assets/impulse-avatars-bgs/impulse-avatar-1.gif",
  "/assets/impulse-avatars-bgs/impulse-avatar-2.gif",
  "/assets/impulse-avatars-bgs/impulse-avatar-3.gif",
];

const socialLinks = [
  { href: "https://discord.com/users/528582854142328858/", label: "Discord", icon: "/assets/icons/Discord-Symbol-Blurple.png", alt: "Discord" },
  { href: "https://www.reddit.com/user/ImpulsehasADHD/", label: "Reddit", icon: "/assets/icons/reddit-logo.png", alt: "Reddit" },
  { href: "https://x.com/ImpulseHasADHD", label: "Twitter", icon: "/assets/icons/twitter-logo.png", alt: "Twitter" },
  { href: "https://bsky.app/profile/impulse-adhd.bsky.social", label: "Bluesky", icon: "/assets/icons/bluesky-logo.png", alt: "Bluesky" },
];

const categories = [
  { id: "bug", value: "bug", emoji: "🐛", label: "Bugs / Issues" },
  { id: "review", value: "review", emoji: "💬", label: "Review / Thanks" },
  { id: "suggestion", value: "suggestion", emoji: "💡", label: "Suggestion" },
  { id: "direct", value: "direct", emoji: "📨", label: "Message Impulse", isLink: true },
];

type SubmitStatus = "idle" | "loading" | "success" | "error";

export default function ContactSection() {
  const [avatarIndex, setAvatarIndex] = useState(0);
  const [category, setCategory] = useState("");
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [showCategoryError, setShowCategoryError] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");

  const handleAvatarSwap = () => setAvatarIndex((prev) => (prev + 1) % avatars.length);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!category) { setShowCategoryError(true); return; }
    setShowCategoryError(false);
    setSubmitStatus("loading");
    try {
      await new Promise((res) => setTimeout(res, 1000));
      setSubmitStatus("success");
      setCategory(""); setUsername(""); setMessage("");
    } catch {
      setSubmitStatus("error");
    } finally {
      setTimeout(() => setSubmitStatus("idle"), 3000);
    }
  };

  return (
    <section className="bg-[#F4F3FF] dark:bg-[#0a0918] py-20" id="contact-section">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-6 items-stretch">

          {/* Left — Creator Info */}
          <div className="lg:col-span-2 bg-[#8370FE] dark:bg-[#6B5FE4] rounded-3xl p-8 flex flex-col items-center text-center relative overflow-hidden">
            {/* Background pattern */}
            <div
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />

            <div className="relative z-10 flex flex-col items-center gap-5 flex-1">
              {/* Avatar */}
              <div className="relative mt-4">
                <div className="w-24 h-24 rounded-full overflow-hidden ring-4 ring-white/30">
                  <Image
                    src={avatars[avatarIndex]}
                    alt="Impulse, the creator"
                    width={96}
                    height={96}
                    className="w-full h-full object-cover"
                  />
                </div>
                <button
                  onClick={handleAvatarSwap}
                  aria-label="Change avatar"
                  className="absolute -bottom-1 -right-1 w-7 h-7 bg-white rounded-full flex items-center justify-center text-[#8370FE] shadow-md hover:scale-110 transition-transform"
                >
                  <i className="bx bx-refresh text-sm" />
                </button>
              </div>

              {/* Name & bio */}
              <div>
                <h3 className="text-xl font-extrabold text-white mb-2">Impulse</h3>
                <p className="text-white/75 text-[13.5px] leading-relaxed">
                  Can be found on Discord Voice Channels, talking, helping someone out or building fun new things for the community.
                </p>
              </div>

              {/* Divider */}
              <div className="w-full border-t border-white/20" />

              {/* Social links */}
              <div className="w-full">
                <p className="text-white/60 text-[12.5px] font-semibold mb-3">
                  Found a bug or have a suggestion?
                </p>
                <div className="flex items-center justify-center gap-3">
                  {socialLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.label}
                      className="w-10 h-10 bg-white/15 hover:bg-white/30 rounded-xl flex items-center justify-center transition-all hover:scale-110"
                    >
                      <Image src={link.icon} alt={link.alt} width={22} height={22} className="object-contain" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right — Feedback Form */}
          <div className="lg:col-span-3 bg-white dark:bg-white/5 border border-[#E8E6FF] dark:border-white/10 rounded-3xl p-8 flex flex-col gap-5">
            <div>
              <h3 className="text-2xl font-extrabold text-[#1E1E3A] dark:text-white mb-1">
                Leave Feedback
              </h3>
              <p className="text-[13.5px] text-[#676781] dark:text-gray-400 leading-relaxed">
                Pick what fits your vibe, drop your thoughts, hit send. Your feedback helps make this less chaotic for everyone with ADHD brains! 🧠✨
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* Category pills */}
              <div className="flex flex-col gap-2">
                <label className="text-[13px] font-bold text-[#1E1E3A] dark:text-white">
                  What&apos;s this about?
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {categories.map((cat) => (
                    <label
                      key={cat.id}
                      htmlFor={cat.id}
                      className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border-2 cursor-pointer transition-all text-[13px] font-semibold ${
                        category === cat.value
                          ? "border-[#8370FE] bg-[#F4F3FF] dark:bg-[#8370FE]/15 text-[#8370FE]"
                          : "border-[#E8E6FF] dark:border-white/15 text-[#676781] dark:text-gray-400 hover:border-[#8370FE]/40"
                      }`}
                    >
                      <input
                        type="radio"
                        id={cat.id}
                        name="category"
                        value={cat.value}
                        checked={category === cat.value}
                        onChange={() => { setCategory(cat.value); setShowCategoryError(false); }}
                        className="hidden"
                      />
                      <span>{cat.emoji}</span>
                      <span>
                        {cat.isLink ? (
                          <>
                            Message{" "}
                            <Link href="https://discord.com/users/528582854142328858/" target="_blank" className="underline text-[#8370FE]">
                              Impulse
                            </Link>
                          </>
                        ) : cat.label}
                      </span>
                    </label>
                  ))}
                </div>

                {showCategoryError && (
                  <p className="text-[12.5px] text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-400/10 border border-amber-200 dark:border-amber-400/20 rounded-xl px-3 py-2">
                    🤔 Pick a category so I know if you&apos;re thanking me or roasting me!
                  </p>
                )}
                {!category && !showCategoryError && (
                  <p className="text-[12.5px] text-[#9898A6] dark:text-gray-500">
                    👆 Pick a category to get started
                  </p>
                )}
              </div>

              {/* Username */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="username" className="text-[13px] font-bold text-[#1E1E3A] dark:text-white">
                  Your Name / Username
                </label>
                <input
                  type="text"
                  id="username"
                  placeholder="How should I call you?"
                  maxLength={50}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 bg-[#F8F7FF] dark:bg-white/8 border border-[#E8E6FF] dark:border-white/15 rounded-xl text-[14px] text-[#1E1E3A] dark:text-white placeholder-[#9898A6] focus:outline-none focus:border-[#8370FE] focus:ring-2 focus:ring-[#8370FE]/20 transition-all"
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-[13px] font-bold text-[#1E1E3A] dark:text-white">
                  Your Feedback
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Pick a category first to see what kind of feedback to share..."
                  maxLength={1000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 bg-[#F8F7FF] dark:bg-white/8 border border-[#E8E6FF] dark:border-white/15 rounded-xl text-[14px] text-[#1E1E3A] dark:text-white placeholder-[#9898A6] focus:outline-none focus:border-[#8370FE] focus:ring-2 focus:ring-[#8370FE]/20 transition-all resize-none"
                />
                <span className="text-right text-[12px] text-[#9898A6] dark:text-gray-500">
                  {message.length} / 1000
                </span>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={submitStatus === "loading"}
                className={`w-full py-3 rounded-xl text-[14px] font-bold text-white transition-all duration-200 flex items-center justify-center gap-2 ${
                  submitStatus === "success"
                    ? "bg-green-500"
                    : submitStatus === "error"
                    ? "bg-red-500"
                    : "bg-[#8370FE] hover:bg-[#6B5FE4] shadow-md shadow-[#8370FE]/25 hover:-translate-y-px"
                } disabled:opacity-60 disabled:cursor-not-allowed`}
              >
                {submitStatus === "idle" && <><i className="bx bx-send" /> Send Feedback</>}
                {submitStatus === "loading" && <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending...</>}
                {submitStatus === "success" && <><i className="bx bx-check text-lg" /> Sent!</>}
                {submitStatus === "error" && <><i className="bx bx-x text-lg" /> Failed — try again</>}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}