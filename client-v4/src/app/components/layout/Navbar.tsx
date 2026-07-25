"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { useAuth } from "../../../context/AuthContext";
import toast from "react-hot-toast";

type Props = {
  onLoginClick: () => void;
  onAddExpert: () => void;
};

// Update navLinks to include scroll targets
const navLinks = [
  {
    href: "/#search-section",
    icon: "bx-search",
    label: "Find Experts",
    scroll: true,
  },
  { href: "/whats-new", icon: "bx-gift", label: "What's New", scroll: false },
  { href: "/adhd-fun", icon: "bx-grid-alt", label: "ADHD Fun", scroll: false },
  {
    href: "/#community-section",
    icon: "bx-group",
    label: "Community",
    scroll: true,
  },
  {
    href: "/#contact-section",
    icon: "bx-envelope",
    label: "Contact",
    scroll: true,
  },
];

export default function Navbar({ onLoginClick, onAddExpert }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isDyslexic, setIsDyslexic] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, isLoggedIn, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleNavClick = (
    e: React.MouseEvent,
    href: string,
    scroll: boolean,
  ) => {
    if (!scroll) return; // let Next.js handle normal links

    e.preventDefault();
    const sectionId = href.split("#")[1];

    if (window.location.pathname === "/") {
      // already on homepage — just scroll
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: "smooth" });
    } else {
      // on another page — navigate to homepage with hash
      window.location.href = href;
    }
  };

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = isDark ? "light" : "dark";
    setIsDark(!isDark);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  const toggleSound = () => {
    setIsMuted(!isMuted);
    document.documentElement.setAttribute("data-sound", isMuted ? "on" : "off");
  };

  const toggleDyslexic = () => {
    setIsDyslexic(!isDyslexic);
    document.documentElement.setAttribute(
      "data-font",
      isDyslexic ? "standard" : "dyslexic",
    );
  };

  const iconBtns = [
    {
      fn: toggleTheme,
      icon: isDark ? "bx-sun" : "bx-moon",
      label: "Toggle theme",
    },
    {
      fn: toggleSound,
      icon: isMuted ? "bx-volume-mute" : "bx-volume-full",
      label: "Toggle sound",
    },
    { fn: toggleDyslexic, icon: "bx-font", label: "Toggle font" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white dark:bg-[#0d0d1a] shadow-sm border-b border-[#F1F1F7] dark:border-gray-800"
          : "bg-white/80 dark:bg-[#0d0d1a]/80 backdrop-blur-md border-b border-[#F1F1F7] dark:border-gray-800"
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-[64px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-9 h-9 rounded-full overflow-hidden shrink-0 ring-2 ring-[#8370FE]/20 group-hover:ring-[#8370FE]/50 transition-all duration-200">
              <Image
                src="/assets/logo/adhd-logo.gif"
                alt=""
                width={36}
                height={36}
                className="w-full h-full object-cover"
                aria-hidden
              />
            </div>
            <div className="hidden sm:block">
              <p className="text-[15px] font-extrabold text-[#1E1E3A] dark:text-white leading-none">
                ADHD Friendly
              </p>
              <p className="text-[13px] font-bold text-[#8370FE] leading-none mt-0.5">
                Psychs
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href, link.scroll)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-[13.5px] font-semibold text-[#676781] dark:text-gray-400 hover:text-[#8370FE] dark:hover:text-[#9d8ffe] hover:bg-[#8370FE]/8 dark:hover:bg-[#8370FE]/15 transition-all duration-150 cursor-pointer"
              >
                <i className={`bx ${link.icon} text-base`} />
                <span>{link.label}</span>
              </a>
            ))}

            {/* Add an Expert — opens modal */}
            <button
              onClick={onAddExpert}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-[13.5px] font-semibold text-[#676781] dark:text-gray-400 hover:text-[#8370FE] dark:hover:text-[#9d8ffe] hover:bg-[#8370FE]/8 dark:hover:bg-[#8370FE]/15 transition-all duration-150 cursor-pointer"
            >
              <i className="bx bx-plus-medical text-base" />
              <span>Add an Expert</span>
            </button>
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-1.5">
            {/* Icon buttons */}
            {iconBtns.map((b) => (
              <button
                key={b.label}
                onClick={b.fn}
                aria-label={b.label}
                className="hidden sm:flex w-9 h-9 items-center justify-center rounded-lg text-[#676781] dark:text-gray-400 hover:text-[#8370FE] dark:hover:text-[#9d8ffe] hover:bg-[#8370FE]/8 dark:hover:bg-[#8370FE]/15 transition-all duration-150 cursor-pointer"
              >
                <i className={`bx ${b.icon} text-[19px]`} />
              </button>
            ))}

            {/* Login button */}
            {isLoggedIn ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F4F3FF] dark:bg-[#8370FE]/15 hover:bg-[#E8E6FF] dark:hover:bg-[#8370FE]/25 transition-all cursor-pointer"
                >
                  <div className="w-7 h-7 rounded-full bg-[#8370FE] flex items-center justify-center text-white text-[12px] font-bold shrink-0">
                    {user?.email?.[0].toUpperCase()}
                  </div>
                  <span className="text-[13px] font-semibold text-[#1E1E3A] dark:text-white hidden sm:block max-w-[120px] truncate">
                    {user?.email}
                  </span>
                  <i
                    className={`bx bx-chevron-down text-[#676781] transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 top-full mt-2 w-52 bg-white dark:bg-[#0d0b1e] border border-[#E8E6FF] dark:border-white/10 rounded-2xl shadow-xl overflow-hidden">
                    <div className="px-4 py-3 border-b border-[#E8E6FF] dark:border-white/10">
                      <p className="text-[12px] text-[#9898A6] dark:text-gray-500">
                        Logged in as
                      </p>
                      <p className="text-[13px] font-semibold text-[#1E1E3A] dark:text-white truncate">
                        {user?.email}
                      </p>
                    </div>
                    <div className="p-1.5">
                      <button
                        onClick={() => {
                          logout();
                          setDropdownOpen(false);
                          toast.success("Logged out successfully!");
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2.5 text-[13px] font-semibold text-red-500 hover:bg-red-50 dark:hover:bg-red-400/10 rounded-xl transition-all cursor-pointer"
                      >
                        <i className="bx bx-log-out text-base" />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onLoginClick}
                className="px-5 py-2.5 bg-[#8370FE] hover:bg-[#6B5FE4] text-white text-[13.5px] font-bold rounded-full shadow-md shadow-[#8370FE]/25 hover:-translate-y-px transition-all duration-150 whitespace-nowrap cursor-pointer"
              >
                Login/Signup
              </button>
            )}

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              className="lg:hidden w-9 h-9 flex flex-col justify-center items-center gap-[5px] rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
            >
              <span
                className={`w-5 h-0.5 bg-gray-700 dark:bg-gray-300 rounded-full transition-all duration-200 ${mobileOpen ? "rotate-45 translate-y-[7px]" : ""}`}
              />
              <span
                className={`w-5 h-0.5 bg-gray-700 dark:bg-gray-300 rounded-full transition-all duration-200 ${mobileOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`w-5 h-0.5 bg-gray-700 dark:bg-gray-300 rounded-full transition-all duration-200 ${mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""}`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${mobileOpen ? "max-h-96" : "max-h-0"}`}
      >
        <div className="border-t border-[#F1F1F7] dark:border-gray-800 bg-white dark:bg-[#0d0d1a] px-6 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 text-sm font-semibold text-[#676781] dark:text-gray-400 hover:text-[#8370FE] dark:hover:text-[#9d8ffe] hover:bg-[#8370FE]/8 dark:hover:bg-[#8370FE]/15 rounded-xl transition-all"
            >
              <i className={`bx ${link.icon} text-base`} />
              <span>{link.label}</span>
            </Link>
          ))}

          {/* Mobile icon buttons */}
          <div className="flex items-center gap-2 mt-3 pt-3 border-t border-[#F1F1F7] dark:border-gray-800">
            {iconBtns.map((b) => (
              <button
                key={b.label}
                onClick={b.fn}
                aria-label={b.label}
                className="w-9 h-9 flex items-center justify-center rounded-lg text-[#676781] dark:text-gray-400 hover:text-[#8370FE] hover:bg-[#8370FE]/8 transition-all"
              >
                <i className={`bx ${b.icon} text-lg`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
