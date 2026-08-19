import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, Trash2, ArrowRight, ShieldCheck, Compass } from 'lucide-react';
import { getFavorites, saveFavorites } from '../services/favorites';
import { getAllBeaches } from '../services/beachService';
import ScoreRing from '../components/ScoreRing';
import SkeletonLoader from '../components/SkeletonLoader';

export default function FavoritesPage() {
  const [favoriteBeaches, setFavoriteBeaches] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadFavs = async () => {
    setLoading(true);
    try {
      const all = await getAllBeaches();
      const favIds = getFavorites();
      const filtered = all.filter(b => favIds.includes(b.id));
      setFavoriteBeaches(filtered);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFavs();
  }, []);

  const handleRemove = (beachId) => {
    const currentFavs = getFavorites();
    const updated = currentFavs.filter(id => id !== beachId);
    saveFavorites(updated);
    setFavoriteBeaches(favoriteBeaches.filter(b => b.id !== beachId));
  };

  if (loading) return <SkeletonLoader type="dashboard" />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold text-rose-600 uppercase tracking-wider">
          <Heart className="w-4 h-4 text-rose-600 fill-current" />
          <span>Personal Saved Destinations</span>
        </div>
        <h1 className="text-3xl font-black text-navy-900">
          My Saved Beaches ({favoriteBeaches.length})
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-2xl font-medium">
          Persisted in your browser storage. Track live safety scores for your preferred coastal spots.
        </p>
      </div>

      {/* Grid of Saved Beaches */}
      {favoriteBeaches.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteBeaches.map((beach) => (
            <div
              key={beach.id}
              className="bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-card-hover transition-all p-6 flex flex-col justify-between space-y-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-extrabold text-navy-900">
                      {beach.name}
                    </h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-ocean-600 shrink-0" />
                      {beach.location}
                    </p>
                  </div>

                  <button
                    onClick={() => handleRemove(beach.id)}
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                    title="Remove from Saved Beaches"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Score Ring Display */}
                <div className="my-6 py-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-center">
                  <ScoreRing score={beach.score} band={beach.band} size="sm" showDetails={true} />
                </div>

                {/* Quick Details */}
                <div className="space-y-1.5 text-xs text-slate-600">
                  <p><strong>Waves:</strong> {beach.waveSummary}</p>
                  <p><strong>Wind:</strong> {beach.windSummary}</p>
                </div>
              </div>

              {/* Action Link */}
              <Link
                to={`/beach/${beach.id}`}
                className="w-full py-3 px-4 rounded-xl bg-ocean-600 text-white font-bold text-xs flex items-center justify-center gap-2 hover:bg-ocean-700 transition-colors shadow-2xs"
              >
                <span>Open Beach Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-100 space-y-4 max-w-md mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center mx-auto">
            <Heart className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-navy-900">No Saved Beaches Yet</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Click the heart icon on any beach card or dashboard to bookmark your favorite coastal spots.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-ocean-600 text-white text-xs font-bold hover:bg-ocean-700 transition-colors shadow-sm"
          >
            <Compass className="w-4 h-4" />
            Explore All Beaches
          </Link>
        </div>
      )}
    </div>
  );
}
