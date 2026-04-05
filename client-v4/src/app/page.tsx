"use client";
import { useState } from "react";

import FindExpert from "./components/home/FindExpert";
import Hero from "./components/home/Home";
import GoodMatches from "./components/home/GoodMatches";
import FindYourPeople from "./components/home/FindYourPeople";
import ContactSection from "./components/home/ContactSection";
import AddExpertModal from "./components/experts/AddExpertModal";

export default function Home() {
  const [results, setResults] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [hasSearched, setHasSearched] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [addExpertOpen, setAddExpertOpen] = useState(false);

  const handleSearch = async (filters: any) => {
    setIsLoading(true);
    setHasSearched(true);
    try {
      const params = new URLSearchParams();
      if (filters.city) params.append("city", filters.city);
      if (filters.profession) params.append("profession", filters.profession);
      if (filters.mode) params.append("mode", filters.mode);
      params.append("page", String(currentPage));

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/experts/search?${params}`,
      );
      const data = await res.json();

      if (data.success) {
        setResults(data.data.experts);
        setTotalResults(data.data.pagination.total);
        setTotalPages(data.data.pagination.totalPages);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main>
      <Hero onAddExpert={() => setAddExpertOpen(true)} />
      <FindExpert onSearch={handleSearch} />
      <GoodMatches
        results={results}
        totalResults={totalResults}
        currentPage={currentPage}
        totalPages={totalPages}
        hasSearched={hasSearched}
        isLoading={isLoading}
        onPrevPage={() => setCurrentPage((p) => p - 1)}
        onNextPage={() => setCurrentPage((p) => p + 1)}
      />
      <FindYourPeople />
      <ContactSection />
      <AddExpertModal
        isOpen={addExpertOpen}
        onClose={() => setAddExpertOpen(false)}
      />
    </main>
  );
}
