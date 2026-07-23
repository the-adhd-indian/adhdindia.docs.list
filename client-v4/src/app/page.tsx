"use client";
import { useState } from "react";

import FindExpert from "./components/home/FindExpert";
import Hero from "./components/home/Home";
import GoodMatches from "./components/home/GoodMatches";
import FindYourPeople from "./components/home/FindYourPeople";
import ContactSection from "./components/home/ContactSection";
import AddExpertModal from "./components/experts/AddExpertModal";

type SearchFilters = { city: string; profession: string; mode: string };

export default function Home() {
  const [results, setResults] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [hasSearched, setHasSearched] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [addExpertOpen, setAddExpertOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState<SearchFilters | null>(null);

  const fetchResults = async (filters: SearchFilters, page: number) => {
    setIsLoading(true);
    setHasSearched(true);
    try {
      const params = new URLSearchParams();
      if (filters.city) params.append("city", filters.city);
      if (filters.profession) params.append("profession", filters.profession);
      if (filters.mode) params.append("mode", filters.mode);
      params.append("page", String(page));

      const res = await fetch(`/api/experts/search?${params}`);
      const data = await res.json();

      if (data.success) {
        setResults(data.data.experts);
        setTotalResults(data.data.pagination.total);
        setTotalPages(data.data.pagination.totalPages);
        setCurrentPage(data.data.pagination.page);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (filters: SearchFilters) => {
    setActiveFilters(filters);
    fetchResults(filters, 1);
  };

  const goToPage = (page: number) => {
    if (!activeFilters || page < 1 || page > totalPages) return;
    fetchResults(activeFilters, page);
    document
      .getElementById("results-section")
      ?.scrollIntoView({ behavior: "smooth" });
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
        onPrevPage={() => goToPage(currentPage - 1)}
        onNextPage={() => goToPage(currentPage + 1)}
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
