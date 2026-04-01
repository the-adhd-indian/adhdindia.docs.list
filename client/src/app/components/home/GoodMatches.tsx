"use client";

import Image from "next/image";
import Link from "next/link";

// This will come from Supabase later
type Expert = {
  id: string;
  name: string;
  slug: string;
  // add more fields when Supabase is connected
};

type GoodMatchesProps = {
  results: Expert[];
  totalResults: number;
  currentPage: number;
  totalPages: number;
  hasSearched: boolean;
  onPrevPage: () => void;
  onNextPage: () => void;
};

export default function GoodMatches({
  results = [],
  totalResults = 0,
  currentPage = 1,
  totalPages = 1,
  hasSearched = false,
  onPrevPage,
  onNextPage,
}: GoodMatchesProps) {
  const showEmpty = !hasSearched;
  const showNoResults = hasSearched && results.length === 0;
  const showResults = hasSearched && results.length > 0;

  return (
    <section className="results-section" id="results-section">
      <div className="container">

        {/* Header */}
        <div className="results-header">
          <div className="section-title-wrap">
            <div className="section-icon">👩‍⚕️</div>
            <h2>Good Matches</h2>
          </div>
          <div className="results-controls">
            <span className="pill">{totalResults} results</span>
          </div>
        </div>

        {/* Results Grid */}
        <div className="results-grid" id="results-container">

          {/* Empty state - no search yet */}
          {showEmpty && (
            <div className="empty-state" id="empty-search">
              <Image
                src="/assets/icons/search.png"
                alt=""
                width={80}
                height={80}
                aria-hidden="true"
              />
              <h3>Let&apos;s find an expert!</h3>
              <p>Use the search filters above to find ADHD-friendly professionals near you.</p>
            </div>
          )}

          {/* No results state */}
          {showNoResults && (
            <div className="empty-state" id="no-results">
              <Image
                src="/assets/icons/no-results.png"
                alt="No Results"
                width={80}
                height={80}
                aria-hidden="true"
              />
              <h3>No matches found</h3>
              <p>
                Try different filters or{" "}
                <Link href="/add-experts" className="text-btn">
                  add a professional
                </Link>{" "}
                you know.
              </p>
            </div>
          )}

          {/* Results - will be doctor cards when Supabase is connected */}
          {showResults && results.map((expert) => (
            <div key={expert.id} className="doctor-card">
              {/* DoctorCard component will go here */}
              <p>{expert.name}</p>
            </div>
          ))}

        </div>

        {/* Pagination */}
        {showResults && totalPages > 1 && (
          <div className="pagination-container" id="main-pagination">
            <button
              className="pagination-btn"
              onClick={onPrevPage}
              disabled={currentPage === 1}
              aria-label="Previous page"
            >
              <i className="bx bx-chevron-left"></i>
              Previous
            </button>

            <div className="pagination-info">
              <span className="page-indicator">
                Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
              </span>
            </div>

            <button
              className="pagination-btn"
              onClick={onNextPage}
              disabled={currentPage === totalPages}
              aria-label="Next page"
            >
              Next
              <i className="bx bx-chevron-right"></i>
            </button>
          </div>
        )}

      </div>
    </section>
  );
}