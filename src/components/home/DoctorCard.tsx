import { Doctor, Review } from '@/lib/api';
import { Button } from '@/components/ui/Button';
import { Star, MapPin, Stethoscope, Phone, Quote } from 'lucide-react';
import { useState } from 'react';

interface DoctorCardProps {
  doctor: Doctor;
  reviews: Review[];
  onAddReview: (doctor: Doctor) => void;
  onUpdateInfo: (doctor: Doctor) => void;
}

export default function DoctorCard({ doctor, reviews, onAddReview, onUpdateInfo }: DoctorCardProps) {
  const [showAllReviews, setShowAllReviews] = useState(false);
  const displayedReviews = showAllReviews ? reviews : reviews.slice(0, 2);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-200 flex flex-col h-full">
      {/* Doctor Header */}
      <div className="p-6 pb-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">{doctor.name}</h3>
            <div className="flex items-center text-sm text-gray-600 mb-2">
              <span className="font-semibold text-primary mr-2">{reviews.length} Review{reviews.length !== 1 ? 's' : ''}</span>
              {/* Star Rating Average could go here if calculated */}
            </div>

            <div className="space-y-1.5 mt-3">
              <div className="flex items-center text-gray-700 text-sm">
                <Stethoscope className="w-4 h-4 mr-2 text-gray-400" />
                <span>{doctor.profession}</span>
              </div>
              <div className="flex items-center text-gray-700 text-sm">
                <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                <span>{doctor.city}</span>
              </div>
              <div className="flex items-center text-gray-700 text-sm">
                <Phone className="w-4 h-4 mr-2 text-gray-400" />
                <span className="truncate max-w-[200px]" title={doctor.contact}>{doctor.contact}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-end gap-2">
             <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
               {Array.isArray(doctor.mode) ? doctor.mode.join(' / ') : doctor.mode}
             </span>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <Button
            variant="outline"
            size="sm"
            className="flex-1 border-primary text-primary hover:bg-primary/5"
            onClick={() => onAddReview(doctor)}
          >
            Add Review
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="flex-1 text-gray-500 hover:text-gray-900"
            onClick={() => onUpdateInfo(doctor)}
          >
            Update Info
          </Button>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="bg-gray-50 p-4 border-t border-gray-100 flex-grow">
        {reviews.length > 0 ? (
          <div className="space-y-3">
            {displayedReviews.map((review) => (
              <div key={review.id} className="bg-white p-3 rounded border border-gray-100 text-sm">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-semibold text-gray-900 flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs text-gray-600">
                      {getInitials(review.responderName || 'Anon')}
                    </div>
                    {review.responderName || 'Anonymous'}
                  </div>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'fill-current' : 'text-gray-300'}`} />
                    ))}
                  </div>
                </div>
                <div className="relative pl-3">
                   <Quote className="w-3 h-3 text-gray-300 absolute -top-1 -left-1 transform -scale-x-100" />
                   <p className="text-gray-600 italic line-clamp-3">{review.reviewText}</p>
                </div>
              </div>
            ))}

            {reviews.length > 2 && (
              <button
                onClick={() => setShowAllReviews(!showAllReviews)}
                className="w-full text-center text-xs text-primary font-medium hover:underline py-1"
              >
                {showAllReviews ? 'Show Less' : `Show All ${reviews.length} Reviews`}
              </button>
            )}
          </div>
        ) : (
          <div className="text-center py-4 text-gray-400 text-sm italic">
            No reviews yet. Be the first to add one!
          </div>
        )}
      </div>
    </div>
  );
}
