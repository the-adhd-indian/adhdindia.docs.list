"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef } from "react";

const avatars = [
  "/assets/impulse-avatars-bgs/impulse-avatar-1.gif",
  "/assets/impulse-avatars-bgs/impulse-avatar-2.gif",
  "/assets/impulse-avatars-bgs/impulse-avatar-3.gif",
];

const socialLinks = [
  {
    href: "https://discord.com/users/528582854142328858/",
    label: "Discord",
    icon: "/assets/icons/Discord-Symbol-Blurple.png",
    alt: "Discord Icon",
  },
  {
    href: "https://www.reddit.com/user/ImpulsehasADHD/",
    label: "Reddit",
    icon: "/assets/icons/reddit-logo.png",
    alt: "Reddit Icon",
  },
  {
    href: "https://x.com/ImpulseHasADHD",
    label: "Twitter",
    icon: "/assets/icons/twitter-logo.png",
    alt: "Twitter Icon",
  },
  {
    href: "https://bsky.app/profile/impulse-adhd.bsky.social",
    label: "Bluesky",
    icon: "/assets/icons/bluesky-logo.png",
    alt: "Bluesky Icon",
  },
];

const categories = [
  { id: "bug", value: "bug", emoji: "🐛", label: "Bugs / Issues" },
  { id: "review", value: "review", emoji: "💬", label: "Review / Thanks" },
  { id: "suggestion", value: "suggestion", emoji: "💡", label: "Suggestion" },
  {
    id: "direct",
    value: "direct",
    emoji: "📨",
    label: "Message Impulse",
    isLink: true,
  },
];

type SubmitStatus = "idle" | "loading" | "success" | "error";

export default function ContactSection() {
  const [avatarIndex, setAvatarIndex] = useState(0);
  const [category, setCategory] = useState("");
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [showCategoryError, setShowCategoryError] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");

  const handleAvatarSwap = () => {
    setAvatarIndex((prev) => (prev + 1) % avatars.length);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!category) {
      setShowCategoryError(true);
      return;
    }

    setShowCategoryError(false);
    setSubmitStatus("loading");

    try {
      // Supabase submit will go here later
      await new Promise((res) => setTimeout(res, 1000)); // placeholder
      setSubmitStatus("success");
      setCategory("");
      setUsername("");
      setMessage("");
    } catch {
      setSubmitStatus("error");
    } finally {
      setTimeout(() => setSubmitStatus("idle"), 3000);
    }
  };

  return (
    <section className="contact-section" id="contact-section">
      <div className="container">
        <div className="two-column-layout">
          {/* Left: Creator Info */}
          <div className="creator-info-column">
            <div className="creator-container">
              <div className="creator-avatar-container">
                <Image
                  src={avatars[avatarIndex]}
                  alt="Impulse, the creator"
                  width={100}
                  height={100}
                  className="creator-avatar"
                />
                <button
                  className="avatar-swap-btn"
                  onClick={handleAvatarSwap}
                  aria-label="Change avatar style"
                >
                  <i className="bx bx-refresh"></i>
                </button>
              </div>
              <div className="creator-message">
                <h3>Impulse</h3>
                <p>
                  Can be found on Discord Voice Channels, talking, helping
                  someone out or building fun new things for the community.
                </p>
              </div>
            </div>

            <div className="contact-links">
              <p>Found a bug or have a suggestion? Reach me at:</p>
              <div className="social-links">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="social-link"
                    aria-label={link.label}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Image
                      src={link.icon}
                      alt={link.alt}
                      width={36}
                      height={36}
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Feedback Form */}
          <div className="feedback-form-container">
            <h3>Leave Feedback</h3>
            <p className="form-subtitle">
              Pick what fits your vibe, drop your thoughts, hit send.
              That&apos;s it. Your feedback helps make this less chaotic for
              everyone with ADHD brains! 🧠✨
            </p>

            <form className="feedback-form" onSubmit={handleSubmit}>
              {/* Category */}
              <div className="form-group">
                <label>What&apos;s this about?</label>
                <div className="pill-selector">
                  {categories.map((cat) => (
                    <div key={cat.id}>
                      <input
                        type="radio"
                        id={cat.id}
                        name="category"
                        value={cat.value}
                        checked={category === cat.value}
                        onChange={() => {
                          setCategory(cat.value);
                          setShowCategoryError(false);
                        }}
                      />
                      <label htmlFor={cat.id} className="pill-option">
                        <span className="pill-emoji">{cat.emoji}</span>
                        <span className="pill-text">
                          {cat.isLink ? (
                            <>
                              Message{" "}
                              <Link
                                href="https://discord.com/users/528582854142328858/"
                                target="_blank"
                                className="impulse-link"
                              >
                                Impulse
                              </Link>
                            </>
                          ) : (
                            cat.label
                          )}
                        </span>
                      </label>
                    </div>
                  ))}
                </div>

                {showCategoryError && (
                  <p className="category-error">
                    🤔 Umm... which button? Pick a category so I know if
                    you&apos;re thanking me or roasting me into oblivion.
                  </p>
                )}
                {!category && !showCategoryError && (
                  <p className="category-helper">
                    👆 Pick a category to get started
                  </p>
                )}
              </div>

              {/* Username */}
              <div className="form-group">
                <label htmlFor="username">Your Name / Username</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  placeholder="How should I call you?"
                  maxLength={50}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              {/* Message */}
              <div className="form-group">
                <label htmlFor="message">Your Feedback</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Pick a category first to see what kind of feedback to share..."
                  maxLength={1000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
                <span className="char-count">{message.length} / 1000</span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="submit-btn"
                disabled={submitStatus === "loading"}
              >
                {submitStatus === "idle" && <span>Send Feedback</span>}
                {submitStatus === "loading" && (
                  <span>
                    <i className="bx bx-loader-alt bx-spin"></i> Sending...
                  </span>
                )}
                {submitStatus === "success" && (
                  <span>
                    <i className="bx bx-check"></i> Sent!
                  </span>
                )}
                {submitStatus === "error" && (
                  <span>
                    <i className="bx bx-x"></i> Failed
                  </span>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
