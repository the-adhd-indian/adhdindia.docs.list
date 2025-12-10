import { Doctor } from '@/lib/api';
import DoctorCard from './DoctorCard';

interface ResultsGridProps {
  doctors: Doctor[];
  isLoading: boolean;
  hasSearched: boolean;
  onReviewClick: (doctor: Doctor) => void;
}

export default function ResultsGrid({ doctors, isLoading, hasSearched, onReviewClick }: ResultsGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-64 bg-gray-200 rounded-lg"></div>
        ))}
      </div>
    );
  }

  if (!hasSearched) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="text-lg">Use the search bar above to find experts.</p>
      </div>
    );
  }

  if (doctors.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="text-lg">No experts found matching your criteria.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {doctors.map((doctor) => (
        <DoctorCard
          key={doctor.id}
          doctor={doctor}
          onReview={() => onReviewClick(doctor)}
        />
      ))}
    </div>
  );
}
