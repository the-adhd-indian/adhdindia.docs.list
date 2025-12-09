'use client';

import { useState, useEffect } from 'react';
import Modal from '@/components/ui/Modal';
import LoginStep from './LoginStep';
import UserInfoStep from './UserInfoStep';
import ReviewFormStep from './ReviewFormStep';
import { Doctor } from '@/lib/api';
import { auth } from '@/lib/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { CheckCircle2 } from 'lucide-react';

interface ReviewFlowProps {
  isOpen: boolean;
  onClose: () => void;
  doctor: Doctor;
}

// Since we cannot actually submit to the backend (no deploy access), we mock it.
// In a real scenario, this would POST to the backend URL.
const MOCK_SUBMIT_DELAY = 1500;

export default function ReviewFlow({ isOpen, onClose, doctor }: ReviewFlowProps) {
  const [step, setStep] = useState<'login' | 'info' | 'review' | 'success'>('login');
  const [user, setUser] = useState<User | null>(null);
  const [displayName, setDisplayName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Monitor Auth State
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        // If logged in, move to info or review depending on if we have a name
        if (step === 'login') {
            setStep('info');
        }
      } else {
        // If logged out, go back to login
        if (isOpen) setStep('login');
      }
    });
    return () => unsubscribe();
  }, [auth, isOpen, step]);

  const handleLoginSuccess = (user: User) => {
    setUser(user);
    setStep('info');
  };

  const handleInfoSubmit = (name: string) => {
    setDisplayName(name);
    setStep('review');
  };

  const handleReviewSubmit = async (rating: number, reviewText: string) => {
    setIsSubmitting(true);

    // Simulate API Call
    await new Promise(resolve => setTimeout(resolve, MOCK_SUBMIT_DELAY));

    console.log("Submitting Review:", {
      doctor: doctor.mhpid,
      rating,
      review: reviewText,
      author: displayName,
      email: user?.email
    });

    // TODO: Real implementation would use:
    // await fetch(BACKEND_URL, {
    //   method: 'POST',
    //   body: JSON.stringify({ action: 'submitReview', data: { ... } })
    // });

    setIsSubmitting(false);
    setStep('success');
  };

  const getTitle = () => {
    switch(step) {
      case 'login': return "Log in to Review";
      case 'info': return "About You";
      case 'review': return "Write Review";
      case 'success': return "Thank You!";
      default: return "";
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={getTitle()}>
      {step === 'login' && (
        <LoginStep onSuccess={handleLoginSuccess} />
      )}

      {step === 'info' && (
        <UserInfoStep onNext={handleInfoSubmit} initialName={user?.displayName || ''} />
      )}

      {step === 'review' && (
        <ReviewFormStep
          doctor={doctor}
          onSubmit={handleReviewSubmit}
          isSubmitting={isSubmitting}
        />
      )}

      {step === 'success' && (
        <div className="text-center py-8">
          <div className="flex justify-center mb-4">
            <CheckCircle2 className="w-16 h-16 text-green-500" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Review Submitted!</h3>
          <p className="text-gray-500 mb-6">
            Your review has been submitted for approval. It will appear on the site once verified.
          </p>
          <button
            onClick={onClose}
            className="text-primary font-medium hover:underline"
          >
            Close
          </button>
        </div>
      )}
    </Modal>
  );
}
