'use client';

import { useState, useEffect } from 'react';
import { fetchDropdownData, fetchDoctorsData, DropdownData, DoctorWithReviews } from '@/lib/api';
import FilterBar from '@/components/home/FilterBar';
import ResultsGrid from '@/components/home/ResultsGrid';
import { Loader2 } from 'lucide-react';
import ReviewFlow from '@/components/reviews/ReviewFlow';

export default function Home() {
  const [dropdownData, setDropdownData] = useState<DropdownData>({ cities: [], professions: [], modes: [] });
  const [doctors, setDoctors] = useState<DoctorWithReviews[]>([]);
  const [isLoadingDropdowns, setIsLoadingDropdowns] = useState(true);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // Modals state
  const [selectedDoctorForReview, setSelectedDoctorForReview] = useState<any | null>(null);

  useEffect(() => {
    async function loadDropdowns() {
      try {
        const data = await fetchDropdownData();
        setDropdownData(data);
      } catch (error) {
        console.error("Failed to load dropdowns", error);
      } finally {
        setIsLoadingDropdowns(false);
      }
    }
    loadDropdowns();
  }, []);

  const handleSearch = async (filters: { city: string; profession: string; mode: string }) => {
    setIsSearching(true);
    setHasSearched(true);
    try {
      const data = await fetchDoctorsData(filters);
      setDoctors(data);
    } catch (error) {
      console.error("Search failed", error);
    } finally {
      setIsSearching(false);
    }
  };

  const handleAddReview = (doctor: any) => {
    setSelectedDoctorForReview(doctor);
  };

  const handleUpdateInfo = (doctor: any) => {
    // Placeholder for update info logic
    alert("Update Info feature coming soon!");
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Hero Section */}
      <section className="bg-hero-bg text-white pt-20 pb-32 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight leading-tight">
            Find the right <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">ADHD Expert</span> for you
          </h1>
          <p className="text-lg md:text-xl text-purple-200 max-w-2xl mx-auto mb-8 font-light">
            Community-verified doctors, authentic reviews, and a safe space to find the help you deserve.
          </p>
        </div>
      </section>

      {/* Filter Bar - positioned to overlap hero */}
      <div className="container mx-auto px-4 relative z-20">
        <FilterBar
          dropdownData={dropdownData}
          onSearch={handleSearch}
          isLoading={isSearching}
        />
      </div>

      {/* Results Section */}
      <div className="container mx-auto px-4 mt-12">
        {hasSearched ? (
           <ResultsGrid
             data={doctors}
             loading={isSearching}
             onAddReview={handleAddReview}
             onUpdateInfo={handleUpdateInfo}
           />
        ) : (
           <div className="text-center py-20 opacity-60">
             <div className="inline-block p-4 rounded-full bg-purple-100 text-purple-600 mb-4">
               <Loader2 className="w-8 h-8 animate-spin-slow" />
             </div>
             <h3 className="text-xl font-medium text-gray-900">Ready to search?</h3>
             <p className="text-gray-500 mt-2">Select your preferences above to find experts near you.</p>
           </div>
        )}
      </div>

      {/* Review Flow Modal */}
      {selectedDoctorForReview && (
        <ReviewFlow
          isOpen={!!selectedDoctorForReview}
          onClose={() => setSelectedDoctorForReview(null)}
          doctor={selectedDoctorForReview}
        />
      )}
    </div>
  );
}
