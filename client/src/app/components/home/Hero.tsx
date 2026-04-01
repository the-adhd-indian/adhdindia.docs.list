"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const professions = [
  "Therapists",
  "Psychiatrists",
  "Psychologists",
  "Counselors",
];

export default function Hero() {
  const [currentText, setCurrentText] = useState("Therapists");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % professions.length);
      setCurrentText(professions[index]);
    }, 2000);
    return () => clearInterval(interval);
  }, [index]);

  return (
    <section className="hero-section" id="hero">
      <div className="container">
        <div className="hero-content">
          <h1>
            ADHD friendly{" "}
            <span id="profession-text" className="typing-text">
              {currentText}
            </span>
            <br />
            <span className="second-line">
              that <i>actually</i> get your ADHD
            </span>
          </h1>
          <p>Crowdsourced by the thriving ADHD community in India</p>
          <div className="hero-cta">
            <Link href="/find-experts" className="action-btn primary">
              <i className="bx bx-search-alt"></i>
              <span>Find an Expert</span>
            </Link>
            <Link href="/add-experts" className="action-btn secondary">
              <i className="bx bx-plus-circle"></i>
              <span>Add an Expert</span>
            </Link>
          </div>
        </div>
      </div>
      <div className="hero-blob"></div>
      <div className="hero-pattern"></div>
    </section>
  );
}
