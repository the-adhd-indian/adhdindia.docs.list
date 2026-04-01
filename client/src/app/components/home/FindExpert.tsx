"use client";

import Link from "next/link";
import { useState } from "react";

const cities: string[] = [
  // will be filled dynamically from Supabase later
];

const professions: string[] = [
  // will be filled dynamically from Supabase later
];

const modes = ["Online", "Offline", "Both"];

export default function FindExpert() {
  const [city, setCity] = useState("");
  const [profession, setProfession] = useState("");
  const [mode, setMode] = useState("");
  const [showWarning, setShowWarning] = useState(false);

  const handleSearch = () => {
    if (!city || !profession) {
      setShowWarning(true);
      return;
    }
    setShowWarning(false);
    // search logic will connect to Supabase later
    console.log({ city, profession, mode });
  };

  return (
    <section className="search-section" id="search-section">
      <div className="container">

        {/* Header */}
        <div className="search-header">
          <div className="section-title-wrap">
            <div className="section-icon">🔎</div>
            <h2>Find Your Expert</h2>
          </div>
          <p className="search-tagline">The nearest experts, just a filter away</p>
        </div>

        {/* Filters */}
        <div className="filter-container">

          <div className="filter-group">
            <label htmlFor="city-select">
              <i className="bx bx-buildings"></i>
              <span>City</span>
            </label>
            <select
              id="city-select"
              className="select-control"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              required
            >
              <option value="" disabled>Which city?</option>
              {cities.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="profession-select">
              <i className="bx bx-user-voice"></i>
              <span>Type of Professional:</span>
            </label>
            <select
              id="profession-select"
              className="select-control"
              value={profession}
              onChange={(e) => setProfession(e.target.value)}
              required
            >
              <option value="" disabled>A therapist or a doctor?</option>
              {professions.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="mode-select">
              <i className="bx bx-laptop"></i>
              <span>Mode of Sessions:</span>
            </label>
            <select
              id="mode-select"
              className="select-control"
              value={mode}
              onChange={(e) => setMode(e.target.value)}
            >
              <option value="" disabled>Select Online or Offline</option>
              {modes.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>

          <button
            id="search-btn"
            className="action-btn primary"
            onClick={handleSearch}
          >
            <i className="bx bx-search-alt"></i>
            <span>Search</span>
          </button>

        </div>

        {/* Helper */}
        <div className="filter-helper">
          {showWarning && (
            <p id="filter-warning" className="warning">
              <i className="bx bx-confused"></i>
              <span>Can you pick a city and type of professional?</span>
            </p>
          )}
          <p className="helper-text">
            <i className="bx bx-bulb"></i>
            <span>Know a great ADHD-friendly doctor or therapist?</span>
            <Link href="/add-experts" className="text-btn">
              Add them to our list
            </Link>
          </p>
        </div>

      </div>
    </section>
  );
}