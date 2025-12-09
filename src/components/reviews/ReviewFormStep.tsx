'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Doctor } from '@/lib/api';
import { Star } from 'lucide-react';

interface ReviewFormStepProps {
  doctor: Doctor;
  onSubmit: (rating: number, review: string) => Promise<void>;
  isSubmitting: boolean;
}

export default function ReviewFormStep({ doctor, onSubmit, isSubmitting }: ReviewFormStepProps) {
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const [hoverRating, setHoverRating] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating > 0 && review.trim()) {
      await onSubmit(rating, review);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gray-50 p-4 rounded-md border border-gray-100 mb-6">
        <p className="font-semibold text-gray-900">{doctor.name}</p>
        <p className="text-sm text-gray-600">{doctor.profession} • {doctor.city}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Rating */}
        <div>
           <label className="block text-sm font-medium text-gray-700 mb-2">
             Rate your experience <span className="text-red-500">*</span>
           </label>
           <div className="flex gap-2">
             {[1, 2, 3, 4, 5].map((star) => (
               <button
                 key={star}
                 type="button"
                 className="focus:outline-none focus:ring-2 focus:ring-primary rounded p-1 transition-transform hover:scale-110"
                 onClick={() => setRating(star)}
                 onMouseEnter={() => setHoverRating(star)}
                 onMouseLeave={() => setHoverRating(0)}
               >
                 <Star
                   className={`w-8 h-8 ${
                     star <= (hoverRating || rating)
                       ? 'fill-yellow-400 text-yellow-400'
                       : 'text-gray-300'
                   }`}
                 />
               </button>
             ))}
           </div>
           {rating > 0 && (
             <p className="text-sm text-primary mt-1 font-medium">
               {rating === 1 && "Poor"}
               {rating === 2 && "Fair"}
               {rating === 3 && "Good"}
               {rating === 4 && "Very Good"}
               {rating === 5 && "Excellent"}
             </p>
           )}
        </div>

        {/* Review Text */}
        <div>
           <label className="block text-sm font-medium text-gray-700 mb-2">
             Write your review <span className="text-red-500">*</span>
           </label>
           <textarea
             required
             rows={4}
             placeholder="Share your experience to help others find the right fit..."
             className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
             value={review}
             onChange={(e) => setReview(e.target.value)}
           />
           <p className="text-xs text-gray-500 mt-1">
             Your review helps others make informed decisions. Please be honest and respectful.
           </p>
        </div>

        <Button
          type="submit"
          className="w-full"
          disabled={rating === 0 || !review.trim() || isSubmitting}
          isLoading={isSubmitting}
        >
          Submit Review
        </Button>
      </form>
    </div>
  );
}
