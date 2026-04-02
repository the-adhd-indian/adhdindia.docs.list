"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const professions = [
  "Psychologists",
  "Therapists",
  "Doctors",
  "Psychs",
  "Psychiatrists",
  "Specialists",
];

export default function Hero() {
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isHighlight, setIsHighlight] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const currentIndex = useRef(0);

  useEffect(() => {
    // Initial delay of 5 seconds like original
    const initialDelay = setTimeout(() => {
      startCycle();
    }, 5000);

    return () => clearTimeout(initialDelay);
  }, []);

  function startCycle() {
    typeWord(professions[currentIndex.current]);
  }

  function typeWord(word: string) {
    setIsTyping(true);
    setIsDeleting(false);
    let charIndex = 0;
    setDisplayText("");

    function typeChar() {
      if (charIndex < word.length) {
        setDisplayText(word.slice(0, charIndex + 1));
        charIndex++;
        setTimeout(typeChar, 100); // typing speed
      } else {
        // word complete — highlight then delete
        setIsHighlight(true);
        setTimeout(() => {
          setIsHighlight(false);
          setIsTyping(false);
          deleteWord(word);
        }, 1500); // pause before deleting
      }
    }

    typeChar();
  }

  function deleteWord(word: string) {
    setIsTyping(true);
    setIsDeleting(true);
    let text = word;

    function deleteChar() {
      if (text.length > 0) {
        text = text.slice(0, -1);
        setDisplayText(text);
        setTimeout(deleteChar, 50); // deletion speed
      } else {
        setIsTyping(false);
        setIsDeleting(false);
        // move to next word
        setTimeout(() => {
          currentIndex.current =
            (currentIndex.current + 1) % professions.length;
          typeWord(professions[currentIndex.current]);
        }, 500); // pause after deletion
      }
    }

    deleteChar();
  }

  return (
    <section className="hero-section" id="hero">
      <div className="container">
        <div className="hero-content">
          <h1>
            ADHD friendly{" "}
            <span
              id="profession-text"
              className={[
                "typing-text",
                isTyping ? "typing" : "",
                isDeleting ? "deleting" : "",
                isHighlight ? "highlight" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {displayText}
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
