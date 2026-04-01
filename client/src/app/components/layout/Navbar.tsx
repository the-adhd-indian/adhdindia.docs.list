"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isDyslexic, setIsDyslexic] = useState(false);

  const navLinks = [
    { href: "/find-experts", icon: "bx-search", label: "Find Experts" },
    { href: "/whats-new", icon: "bx-gift", label: "What's New" },
    { href: "/adhd-fun", icon: "bx-grid-alt", label: "ADHD Fun" },
    { href: "/community", icon: "bx-group", label: "Community" },
    { href: "/add-experts", icon: "bx-plus-medical", label: "Add an Expert" },
    { href: "/contact", icon: "bx-envelope", label: "Contact" },
  ];

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.body.setAttribute("data-theme", isDark ? "light" : "dark");
  };

  const toggleDyslexic = () => {
    setIsDyslexic(!isDyslexic);
    document.body.setAttribute(
      "data-font",
      isDyslexic ? "standard" : "dyslexic",
    );
  };

  const toggleSound = () => {
    setIsMuted(!isMuted);
    document.body.setAttribute("data-sound", isMuted ? "on" : "off");
  };

  return (
    <header className="sticky-header">
      <div className="container">
        {/* Logo */}
        <Link href="/" className="logo" aria-label="ADHD Friendly Psychs Home">
          <div className="spinner-container">
            <Image
              src="/assets/logo/adhd-logo.gif"
              alt=""
              width={40}
              height={40}
              className="spinner-logo"
              aria-hidden="true"
            />
          </div>
          <span>ADHD Friendly Psychs</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="main-nav">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link">
              <i className={`bx ${link.icon}`}></i>
              <span>{link.label}</span>
            </Link>
          ))}
        </nav>

        {/* Controls */}
        <div className="controls">
          <button
            className="icon-btn"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
          >
            <i className={`bx ${isDark ? "bx-sun" : "bx-moon"}`}></i>
          </button>

          <button
            className="icon-btn"
            onClick={toggleSound}
            aria-label="Toggle sound effects"
          >
            <i
              className={`bx ${isMuted ? "bx-volume-mute" : "bx-volume-full"}`}
            ></i>
          </button>

          <button
            className="icon-btn"
            onClick={toggleDyslexic}
            aria-label="Toggle dyslexic font"
          >
            <i className="bx bx-font"></i>
          </button>

          <div id="account-panel">
            <button className="pill-btn">Login/Signup</button>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle mobile menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <nav className="mobile-nav">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link"
              onClick={() => setMobileOpen(false)}
            >
              <i className={`bx ${link.icon}`}></i>
              <span>{link.label}</span>
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
