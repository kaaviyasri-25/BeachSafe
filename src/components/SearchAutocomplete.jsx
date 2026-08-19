import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, ShieldCheck, ChevronRight, Navigation } from 'lucide-react';
import { mockBeaches } from '../data/mockBeaches';
import { calculateSafetyScore } from '../services/scoring';
import { mockWeather } from '../data/mockWeather';
import { mockWaves } from '../data/mockWaves';
import { mockWind } from '../data/mockWind';
import { mockTide } from '../data/mockTide';
import { mockWaterQuality } from '../data/mockWaterQuality';
import { mockAlerts } from '../data/mockAlerts';

export default function SearchAutocomplete({ placeholder = "Search beach by name, location or coastal region...", className = "" }) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [results, setResults] = useState([]);
  const [isLocating, setIsLocating] = useState(false);
  const wrapperRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const q = query.toLowerCase().trim();
    const filtered = mockBeaches.filter(
      b => b.name.toLowerCase().includes(q) || b.location.toLowerCase().includes(q) || b.region.toLowerCase().includes(q)
    ).map(b => {
      const scoring = calculateSafetyScore({
        weather: mockWeather[b.id],
        waves: mockWaves[b.id],
        wind: mockWind[b.id],
        tide: mockTide[b.id],
        waterQuality: mockWaterQuality[b.id],
        alerts: mockAlerts[b.id]
      });
      return { ...b, score: scoring.score, band: scoring.band };
    });

    setResults(filtered);
    setIsOpen(true);
  }, [query]);

  const handleSelect = (beachId) => {
    setQuery('');
    setIsOpen(false);
    navigate(`/beach/${beachId}`);
  };

  const handleNearMe = () => {
    setIsLocating(true);
    setTimeout(() => {
      setIsLocating(false);
      // Simulate finding closest beach (Marina Beach)
      navigate(`/beach/marina-beach`);
    }, 600);
  };

  return (
    <div ref={wrapperRef} className={`relative w-full ${className}`}>
      <div className="relative flex items-center bg-white rounded-2xl border border-slate-200/80 shadow-lg focus-within:ring-2 focus-within:ring-ocean-500 focus-within:border-transparent transition-all">
        <Search className="w-5 h-5 text-slate-400 ml-4 shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.trim() && setIsOpen(true)}
          placeholder={placeholder}
          className="w-full py-4 pl-3 pr-32 text-sm text-navy-900 placeholder:text-slate-400 bg-transparent outline-none font-medium"
        />
        <button
          onClick={handleNearMe}
          disabled={isLocating}
          className="absolute right-2 top-2 bottom-2 px-3 rounded-xl bg-ocean-50 text-ocean-600 hover:bg-ocean-100 font-semibold text-xs flex items-center gap-1.5 transition-colors border border-ocean-100"
          title="Detect current coastal location"
        >
          <Navigation className={`w-3.5 h-3.5 ${isLocating ? 'animate-spin' : ''}`} />
          <span>{isLocating ? 'Locating...' : 'Near Me'}</span>
        </button>
      </div>

      {/* Autocomplete Dropdown */}
      {isOpen && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl border border-slate-100 shadow-xl overflow-hidden z-50 divide-y divide-slate-50 max-h-80 overflow-y-auto">
          {results.length > 0 ? (
            results.map((b) => (
              <button
                key={b.id}
                onClick={() => handleSelect(b.id)}
                className="w-full text-left p-3.5 hover:bg-slate-50 flex items-center justify-between transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-ocean-50 group-hover:text-ocean-600 transition-colors">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-navy-900 group-hover:text-ocean-600 transition-colors">
                      {b.name}
                    </h4>
                    <p className="text-xs text-slate-500">
                      {b.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${b.band.badgeClass}`}>
                    {b.score}/100 • {b.band.label}
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            ))
          ) : (
            <div className="p-4 text-center text-xs text-slate-500">
              No beaches found matching "{query}". Try "Marina", "Kovalam", or "Elliot".
            </div>
          )}
        </div>
      )}
    </div>
  );
}
