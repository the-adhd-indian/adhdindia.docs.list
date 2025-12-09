import { DoctorWithReviews } from '@/lib/api';
import DoctorCard from './DoctorCard';

interface ResultsGridProps {
  data: DoctorWithReviews[];
  loading: boolean;
  onAddReview: (doctor: any) => void;
  onUpdateInfo: (doctor: any) => void;
}

export default function ResultsGrid({ data, loading, onAddReview, onUpdateInfo }: ResultsGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-96 bg-gray-100 rounded-lg"></div>
        ))}
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="text-center py-20 bg-gray-50 rounded-lg border border-gray-100 border-dashed">
        <h3 className="text-lg font-medium text-gray-900">No experts found</h3>
        <p className="text-gray-500 mt-2">Try adjusting your filters to see more results.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 text-sm text-gray-500 font-medium">
        {data.length} Expert{data.length !== 1 ? 's' : ''} found
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map(({ doctor, reviews }) => (
          <DoctorCard
            key={`${doctor.mhpid}-${doctor.id}`} // Ensure unique key
            doctor={doctor}
            reviews={reviews}
            onAddReview={onAddReview}
            onUpdateInfo={onUpdateInfo}
          />
        ))}
      </div>
    </div>
  );
}
