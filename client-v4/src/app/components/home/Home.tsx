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
type Props = {
  onAddExpert: () => void;
};
export default function Hero({ onAddExpert }: Props) {
  const [displayText, setDisplayText] = useState("Therapists");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isHighlight, setIsHighlight] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const currentIndex = useRef(0);
  const started = useRef(false);

  useEffect(() => {
    const delay = setTimeout(() => {
      if (!started.current) {
        started.current = true;
        typeWord(professions[currentIndex.current]);
      }
    }, 2000);
    return () => clearTimeout(delay);
  }, []);

  function typeWord(word: string) {
    setIsTyping(true);
    setIsDeleting(false);
    let charIndex = 0;
    setDisplayText("");

    function typeChar() {
      if (charIndex < word.length) {
        setDisplayText(word.slice(0, charIndex + 1));
        charIndex++;
        setTimeout(typeChar, 100);
      } else {
        setIsHighlight(true);
        setTimeout(() => {
          setIsHighlight(false);
          setIsTyping(false);
          deleteWord(word);
        }, 1500);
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
        setTimeout(deleteChar, 50);
      } else {
        setIsTyping(false);
        setIsDeleting(false);
        setTimeout(() => {
          currentIndex.current =
            (currentIndex.current + 1) % professions.length;
          typeWord(professions[currentIndex.current]);
        }, 500);
      }
    }
    deleteChar();
  }

  return (
    <section className="relative bg-[#F4F3FF] dark:bg-[#0d0b1e] overflow-hidden">
      {/* Subtle blobs */}
      <div className="absolute top-[-80px] right-[-80px] w-[400px] h-[400px] rounded-full bg-[#8370FE]/12 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-60px] left-[-60px] w-[300px] h-[300px] rounded-full bg-[#ff7a33]/8 blur-3xl pointer-events-none" />

      <div className="relative container mx-auto px-6 py-20 md:py-28 flex flex-col items-center text-center">
        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-[#1E1E3A] dark:text-white leading-[1.15] mb-6">
          ADHD friendly{" "}
          <span className="relative inline-block">
            <span
              className={[
                "text-[#8370FE] dark:text-[#a394ff] transition-opacity duration-200",
                isHighlight ? "opacity-60" : "opacity-100",
              ].join(" ")}
            >
              {displayText || "\u00A0"}
            </span>
            <span
              className={[
                "inline-block w-[3px] h-[0.85em] bg-[#8370FE] ml-1 align-middle rounded-sm",
                isTyping ? "animate-pulse" : "opacity-0",
              ].join(" ")}
            />
          </span>
          <br />
          <span className="text-[#1E1E3A] dark:text-white">
            that{" "}
            <em className="italic text-[#8370FE] dark:text-[#a394ff]">
              actually
            </em>{" "}
            get your ADHD
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-[16px] sm:text-[18px] text-[#676781] dark:text-gray-400 max-w-lg mb-10 leading-relaxed">
          Crowdsourced by the thriving ADHD community in India
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
          <Link
            href="/#search-section"
            className="flex items-center gap-2 px-7 py-3.5 bg-[#8370FE] hover:bg-[#6B5FE4] text-white text-[15px] font-bold rounded-full shadow-lg shadow-[#8370FE]/30 hover:shadow-xl hover:shadow-[#8370FE]/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
          >
            <i className="bx bx-search-alt text-lg" />
            <span>Find an Expert</span>
          </Link>

          <button
            onClick={onAddExpert}
            className="flex items-center gap-2 px-7 py-3.5 bg-white dark:bg-white/10 hover:bg-[#EEEEFF] dark:hover:bg-white/15 text-[#8370FE] dark:text-[#a394ff] text-[15px] font-bold rounded-full border border-[#D4CFFF] dark:border-white/20 shadow-sm hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
          >
            <i className="bx bx-plus-circle text-lg" />
            <span>Add an Expert</span>
          </button>
        </div>

        {/* Helper text */}
        <p className="text-[13px] text-[#9898A6] dark:text-gray-500">
          Know a great ADHD-friendly doctor or therapist?{" "}
          <button
            onClick={onAddExpert}
            className="text-[#8370FE] hover:underline font-semibold cursor-pointer"
          >
            Add them to our list
          </button>
        </p>
      </div>
    </section>
  );
}
