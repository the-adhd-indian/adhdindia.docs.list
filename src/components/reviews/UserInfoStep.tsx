'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';

interface UserInfoStepProps {
  onNext: (name: string) => void;
  initialName?: string;
}

export default function UserInfoStep({ onNext, initialName = '' }: UserInfoStepProps) {
  const [name, setName] = useState(initialName);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onNext(name.trim());
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h4 className="text-lg font-medium text-gray-900 mb-2">One last thing</h4>
        <p className="text-gray-500 text-sm">
          How would you like your name to appear on this review?
          <br/>
          (You can use an alias or username)
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Display Name</label>
          <input
            type="text"
            required
            placeholder="e.g. ConcernedParent22"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoFocus
          />
          <p className="text-xs text-gray-400 mt-1">
            We asked you to login so we can prevent spam, but you can stay anonymous publicly.
          </p>
        </div>

        <Button type="submit" className="w-full" disabled={!name.trim()}>
          Continue
        </Button>
      </form>
    </div>
  );
}
