import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Waves,
  ShieldCheck,
  MapPin,
  ArrowRight,
  TrendingUp,
  Wind,
  Sun,
  AlertTriangle,
  Heart,
  Compass,
  CheckCircle2,
  Sliders,
  Sparkles
} from 'lucide-react';
import SearchAutocomplete from '../components/SearchAutocomplete';
import { getAllBeaches } from '../services/beachService';
import ScoreRing from '../components/ScoreRing';
import SkeletonLoader from '../components/SkeletonLoader';
import { isFavorite, toggleFavorite } from '../services/favorites';

export default function Home() {
  const [beaches, setBeaches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all'); // all, safe, surfing, popular
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await getAllBeaches();
        setBeaches(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const handleFavoriteClick = (e, beachId) => {
    e.preventDefault();
    e.stopPropagation();
    const updated = toggleFavorite(beachId);
    setFavorites(updated);
  };

  const filteredBeaches = beaches.filter(b => {
    if (activeFilter === 'safe') return b.score >= 80;
    if (activeFilter === 'surfing') return b.popularActivities.includes('Surfing');
    if (activeFilter === 'popular') return b.activeAlertsCount === 0;
    return true;
  });

  return (
    <div className="space-y-16 pb-12">
      {/* Coastal SaaS Hero Section */}
      <section className="relative bg-gradient-to-b from-navy-900 via-navy-800 to-ocean-900 text-white overflow-hidden pt-12 pb-20 px-4 sm:px-6 lg:px-8 rounded-b-3xl shadow-xl">
        {/* Abstract Ocean Wave Visual Background Overlay */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px]" />

        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-sky-300 text-xs font-bold tracking-wide uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            Real-Time Beach Safety Intelligence
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
            Know Before You Go. <br />
            <span className="bg-gradient-to-r from-sky-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
              Know The Risk. Enjoy Safely.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-medium leading-relaxed">
            Live coastal safety scores computed from wave heights, wind vectors, tide windows, water quality, and active lifeguard advisories.
          </p>

          {/* Hero Search Autocomplete Bar */}
          <div className="pt-4 max-w-2xl mx-auto">
            <SearchAutocomplete placeholder="Search beach by name, district, or surf spot..." />
          </div>

          {/* Quick Stats Banner */}
          <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto text-center">
            <div className="bg-white/5 border border-white/10 backdrop-blur-md p-3 rounded-2xl">
              <span className="text-xl sm:text-2xl font-black text-sky-400 block">6 Coastal</span>
              <span className="text-[11px] text-slate-300 uppercase tracking-wider font-semibold">Active Stations</span>
            </div>
            <div className="bg-white/5 border border-white/10 backdrop-blur-md p-3 rounded-2xl">
              <span className="text-xl sm:text-2xl font-black text-emerald-400 block">100% Data</span>
              <span className="text-[11px] text-slate-300 uppercase tracking-wider font-semibold">Weighted Scoring</span>
            </div>
            <div className="bg-white/5 border border-white/10 backdrop-blur-md p-3 rounded-2xl">
              <span className="text-xl sm:text-2xl font-black text-teal-300 block">7 Activity</span>
              <span className="text-[11px] text-slate-300 uppercase tracking-wider font-semibold">Suitability Checks</span>
            </div>
            <div className="bg-white/5 border border-white/10 backdrop-blur-md p-3 rounded-2xl">
              <span className="text-xl sm:text-2xl font-black text-amber-400 block">24-Hour</span>
              <span className="text-[11px] text-slate-300 uppercase tracking-wider font-semibold">Hourly Forecasts</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        {/* Live Safety Ticker */}
        <div className="bg-emerald-50 border border-emerald-200/80 rounded-2xl p-4 flex items-center justify-between gap-4 shadow-2xs">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-900">
                Coromandel Coastal Status: Normal Advisory
              </h3>
              <p className="text-xs text-emerald-700 font-medium">
                Elliot’s Beach & Silver Beach currently operating under Safe (80+) green conditions.
              </p>
            </div>
          </div>
          <Link
            to="/map"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-emerald-950 underline"
          >
            <span>View Safety Map</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Explore Beaches Section */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-navy-900 tracking-tight">
                Live Beach Safety Overview
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Select any beach to open its complete safety dashboard, activity scores, and hourly trends.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="inline-flex bg-slate-100 p-1 rounded-xl gap-1">
              <button
                onClick={() => setActiveFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeFilter === 'all' ? 'bg-white text-navy-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All Beaches ({beaches.length})
              </button>
              <button
                onClick={() => setActiveFilter('safe')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeFilter === 'safe' ? 'bg-white text-emerald-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Safe (80+)
              </button>
              <button
                onClick={() => setActiveFilter('surfing')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeFilter === 'surfing' ? 'bg-white text-ocean-600 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Surf Spots
              </button>
            </div>
          </div>

          {/* Beach Cards Grid */}
          {loading ? (
            <SkeletonLoader type="dashboard" />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBeaches.map((beach) => {
                const fav = isFavorite(beach.id);
                return (
                  <Link
                    key={beach.id}
                    to={`/beach/${beach.id}`}
                    className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-card-hover transition-all duration-300 overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      {/* Beach Cover Image */}
                      <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                        <img
                          src={beach.image}
                          alt={beach.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                        {/* Top Badges */}
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                          <span className={`text-xs font-extrabold px-3 py-1 rounded-full border backdrop-blur-md shadow-sm ${beach.band.badgeClass}`}>
                            {beach.score}/100 • {beach.band.label}
                          </span>

                          <button
                            onClick={(e) => handleFavoriteClick(e, beach.id)}
                            className={`p-2 rounded-full backdrop-blur-md transition-colors ${
                              fav ? 'bg-rose-500 text-white' : 'bg-white/80 text-slate-700 hover:bg-white'
                            }`}
                            title={fav ? "Saved in Favorites" : "Save Beach"}
                          >
                            <Heart className={`w-4 h-4 ${fav ? 'fill-current' : ''}`} />
                          </button>
                        </div>

                        {/* Bottom Name Overlay */}
                        <div className="absolute bottom-3 left-3 right-3 text-white">
                          <h3 className="text-lg font-bold group-hover:text-sky-300 transition-colors drop-shadow-sm">
                            {beach.name}
                          </h3>
                          <p className="text-xs text-slate-200 flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-sky-400 shrink-0" />
                            {beach.location}
                          </p>
                        </div>
                      </div>

                      {/* Card Content Details */}
                      <div className="p-5 space-y-4">
                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                          {beach.tagline}
                        </p>

                        {/* Key Condition Indicators */}
                        <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-3 rounded-xl border border-slate-100">
                          <div>
                            <span className="text-[10px] uppercase font-bold text-slate-400 block">Weather</span>
                            <span className="font-semibold text-slate-800">{beach.weatherSummary}</span>
                          </div>
                          <div>
                            <span className="text-[10px] uppercase font-bold text-slate-400 block">Waves</span>
                            <span className="font-semibold text-slate-800">{beach.waveSummary}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Footer CTA */}
                    <div className="px-5 py-3.5 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-ocean-600 group-hover:text-ocean-700">
                      <span>View Full Dashboard</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        {/* Why Trust BeachSafe Feature Banner */}
        <section className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-ocean-50 text-ocean-600 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-navy-900">Weighted Scoring Algorithm</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Synthesizes weather (20%), waves (25%), wind (15%), tide (15%), water quality (15%), and safety alerts (10%) into one clear score.
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
              <Sliders className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-navy-900">7 Activity Suitability Models</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Personalized evaluation for Swimming, Surfing, Walking, Family Outings, Boating, Fishing, and Photography.
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-navy-900">Commercial SaaS Reliability</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Designed with explicit text labels alongside color bands, full keyboard accessibility, and offline persistence.
            </p>
          </div>
        </section>

      </div>
    </div>
  );
}
