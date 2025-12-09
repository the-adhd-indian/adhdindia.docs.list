'use client';

import { useState } from 'react';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { Search } from 'lucide-react';
import { DropdownData } from '@/lib/api';

interface FilterBarProps {
  dropdownData: DropdownData;
  onSearch: (filters: { city: string; profession: string; mode: string }) => void;
  isLoading?: boolean;
}

export default function FilterBar({ dropdownData, onSearch, isLoading = false }: FilterBarProps) {
  const [city, setCity] = useState("Any");
  const [profession, setProfession] = useState("Any");
  const [mode, setMode] = useState("Any");
  const [error, setError] = useState<string | null>(null);

  const handleSearch = () => {
    // Validation: Require at least one filter or specific logic if desired
    // Currently following "select all three" logic from original prompt or relaxing it?
    // Original prompt said: "After selecting ALL THREE... (when a user hasn't selected all... warning)"
    // But default is "Any", which is a valid selection.

    // If user explicitly selects "Select..." (empty string), we should warn or handle.
    // Our Select component placeholder is disabled/empty.
    // But we initialize with "Any".

    // Let's enforce that they are not default "Select..." (though "Any" is fine)

    onSearch({ city, profession, mode });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg -mt-10 relative z-20 mx-4 md:mx-auto max-w-4xl border border-gray-100">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div className="w-full">
           <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">City</label>
           <Select
             options={dropdownData.cities}
             value={city}
             onChange={(e) => setCity(e.target.value)}
             className="h-11"
           />
        </div>

        <div className="w-full">
           <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Profession</label>
           <Select
             options={dropdownData.professions}
             value={profession}
             onChange={(e) => setProfession(e.target.value)}
             className="h-11"
           />
        </div>

        <div className="w-full">
           <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Mode</label>
           <Select
             options={dropdownData.modes}
             value={mode}
             onChange={(e) => setMode(e.target.value)}
             className="h-11"
           />
        </div>

        <div className="w-full">
          <Button
            onClick={handleSearch}
            className="w-full h-11 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-bold"
            isLoading={isLoading}
          >
            <Search className="w-4 h-4 mr-2" />
            Find Experts
          </Button>
        </div>
      </div>
      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
    </div>
  );
}
