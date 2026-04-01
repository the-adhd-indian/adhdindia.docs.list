"use client";

import { useState } from "react";
import Hero from "./components/home/Hero";
import FindExpert from "./components/home/FindExpert";
import GoodMatches from "./components/home/GoodMatches";
import FindYourPeople from "./components/home/FindYourPeople";
import ContactSection from "./components/home/ContactSection";

export default function Home() {
  const [results, setResults] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [hasSearched, setHasSearched] = useState(false);

  return (
    <main>
      <Hero />
      <FindExpert
        onSearch={(data) => {
          // Supabase query will go here later
          setHasSearched(true);
        }}
      />
      <GoodMatches
        results={results}
        totalResults={totalResults}
        currentPage={currentPage}
        totalPages={totalPages}
        hasSearched={hasSearched}
        onPrevPage={() => setCurrentPage((p) => p - 1)}
        onNextPage={() => setCurrentPage((p) => p + 1)}
      />
      <FindYourPeople />
      <ContactSection />
    </main>
  );
}
