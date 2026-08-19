import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin,
  Heart,
  Share2,
  Clock,
  Waves,
  Wind,
  Sun,
  Navigation,
  Droplets,
  Users,
  ShieldCheck,
  Sparkles,
  Info,
  ChevronRight,
  RefreshCw,
  ExternalLink,
  ShieldAlert
} from 'lucide-react';
import { getBeachById } from '../services/beachService';
import ScoreRing from '../components/ScoreRing';
import ConditionCard from '../components/ConditionCard';
import ActivityCard from '../components/ActivityCard';
import AlertBanner from '../components/AlertBanner';
import TrendChart from '../components/TrendChart';
import SkeletonLoader from '../components/SkeletonLoader';
import ErrorState from '../components/ErrorState';
import { isFavorite, toggleFavorite } from '../services/favorites';

export default function BeachDashboard() {
  const { id } = useParams();
  const [beach, setBeach] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [fav, setFav] = useState(false);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getBeachById(id || 'marina-beach');
      setBeach(data);
      setFav(isFavorite(data.id));
    } catch (err) {
      setError(err.message || 'Failed to load beach safety data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [id]);

  const handleToggleFavorite = () => {
    if (beach) {
      const updated = toggleFavorite(beach.id);
      setFav(updated.includes(beach.id));
    }
  };

  if (loading) return <SkeletonLoader type="dashboard" />;
  if (error) return <ErrorState message={error} onRetry={loadData} />;
  if (!beach) return <ErrorState message="Beach not found." />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Beach Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-ocean-600 uppercase tracking-wider">
            <MapPin className="w-4 h-4 text-ocean-600" />
            <span>{beach.region} • {beach.location}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-navy-900 tracking-tight">
            {beach.name}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 max-w-2xl font-medium leading-relaxed">
            {beach.description}
          </p>
          <div className="pt-2 flex items-center gap-4 text-xs text-slate-400 font-semibold flex-wrap">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              Updated: {beach.lastUpdated}
            </span>
            <span>•</span>
            <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
              {beach.lifeguardStations} Lifeguard Patrol Stations Active
            </span>
          </div>
        </div>

        {/* Top Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={handleToggleFavorite}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-bold transition-all shadow-2xs ${
              fav
                ? 'bg-rose-50 border-rose-200 text-rose-700'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Heart className={`w-4 h-4 ${fav ? 'fill-current text-rose-500' : ''}`} />
            <span>{fav ? 'Saved in Favorites' : 'Save Beach'}</span>
          </button>
          <Link
            to={`/beach/${beach.id}/details`}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-ocean-600 text-white font-bold text-xs hover:bg-ocean-700 transition-colors shadow-sm"
          >
            <span>Full Details</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Featured Safety Score & Smart Insight Block */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Large Radial Score Ring */}
        <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center">
          <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-4">
            Overall Beach Safety Score
          </h3>
          <ScoreRing score={beach.score} band={beach.band} size="lg" showDetails={true} />

          <div className="mt-6 w-full pt-4 border-t border-slate-100 grid grid-cols-3 gap-1 text-center text-xs">
            <div>
              <span className="text-[10px] text-slate-400 font-bold block uppercase">Waves</span>
              <span className="font-bold text-slate-800">{beach.scoreBreakdown.waves}%</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold block uppercase">Wind</span>
              <span className="font-bold text-slate-800">{beach.scoreBreakdown.wind}%</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold block uppercase">Quality</span>
              <span className="font-bold text-slate-800">{beach.scoreBreakdown.waterQuality}%</span>
            </div>
          </div>
        </div>

        {/* Smart Safety Insight Block */}
        <div className="lg:col-span-2 bg-gradient-to-br from-navy-900 to-ocean-900 text-white rounded-3xl p-6 sm:p-8 shadow-md flex flex-col justify-between relative overflow-hidden">
          <div className="space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-sky-300 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              Smart Safety Insight
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug">
              Coastal Recreation Synthesis
            </h3>

            <p className="text-sm text-slate-200 leading-relaxed font-normal bg-white/5 p-4 rounded-2xl border border-white/10">
              {beach.smartInsight}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-sky-300 font-medium relative z-10">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Algorithmic synthesis powered by BeachSafe Scoring Engine
            </span>
            <Link to="/compare" className="hover:underline flex items-center gap-1">
              Compare with nearby beaches <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Safety Alerts Banner Section */}
      <section className="space-y-3">
        <h3 className="text-lg font-bold text-navy-900 flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-ocean-600" />
          Active Safety Advisories & Lifeguard Bulletins
        </h3>
        <AlertBanner alerts={beach.alerts} />
      </section>

      {/* Condition Cards Grid (6 Metrics) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-navy-900">
            Current Ocean & Climate Metrics
          </h3>
          <span className="text-xs text-slate-500 font-semibold">
            6 Live Data Feeds
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <ConditionCard
            icon={Waves}
            title="Waves & Swell"
            value={`${beach.waves?.waveHeightM || 'N/A'} meters`}
            detail={`Period: ${beach.waves?.wavePeriodSec || 0}s • Rip Risk: ${beach.waves?.ripCurrentRisk || 'Low'}`}
            status={beach.waves?.ripCurrentRisk === 'High' ? 'High Rip' : 'Moderate Waves'}
            statusColor={beach.waves?.ripCurrentRisk === 'High' ? 'rose' : 'sky'}
          />

          <ConditionCard
            icon={Wind}
            title="Wind Speed & Vector"
            value={`${beach.wind?.speedKnots || 0} knots`}
            detail={`Gusts: ${beach.wind?.gustKnots || 0} kts (${beach.wind?.direction || 'N/A'}) • ${beach.wind?.type || 'Sea breeze'}`}
            status={beach.wind?.status || 'Gentle'}
            statusColor={beach.wind?.speedKnots > 18 ? 'amber' : 'green'}
          />

          <ConditionCard
            icon={Sun}
            title="Weather & UV"
            value={`${beach.weather?.temperatureC || 0}°C (${beach.weather?.condition || 'N/A'})`}
            detail={`Feels like: ${beach.weather?.feelsLikeC}°C • UV Index: ${beach.weather?.uvIndex || 0} (${beach.weather?.uvLabel || 'Moderate'})`}
            status={beach.weather?.uvIndex >= 8 ? 'High UV' : 'Pleasant'}
            statusColor={beach.weather?.uvIndex >= 8 ? 'amber' : 'green'}
          />

          <ConditionCard
            icon={Navigation}
            title="Tide Water Level"
            value={`${beach.tide?.currentLevelM || 0} m (${beach.tide?.state || 'Rising'})`}
            detail={`Next High: ${beach.tide?.nextHighTide || 'N/A'} • Next Low: ${beach.tide?.nextLowTide || 'N/A'}`}
            status={beach.tide?.state || 'Normal'}
            statusColor="sky"
          />

          <ConditionCard
            icon={Droplets}
            title="Water Quality"
            value={beach.waterQuality?.rating || 'Good'}
            detail={`Bacteria: ${beach.waterQuality?.enterococciCfu || 0} CFU/100ml • pH: ${beach.waterQuality?.phLevel || 8.1}`}
            status={beach.waterQuality?.statusLabel || 'Clean'}
            statusColor={beach.waterQuality?.rating === 'Excellent' || beach.waterQuality?.rating === 'Good' ? 'green' : 'amber'}
          />

          <ConditionCard
            icon={Users}
            title="Crowd Density"
            value={beach.peakCrowdHours ? 'Moderate Visitor Flow' : 'Low Crowd'}
            detail={`Peak Hours: ${beach.peakCrowdHours} • Parking: ${beach.facilities?.parking?.available ? 'Available' : 'Limited'}`}
            status="Standard"
            statusColor="slate"
          />
        </div>
      </section>

      {/* "What can you do today?" Activity Suitability Grid (7 Activities) */}
      <section className="space-y-4">
        <div>
          <h3 className="text-lg font-bold text-navy-900">
            What can you do today? Activity Suitability
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            Algorithmic evaluation tailored for specific recreational water & shore sports.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {beach.activities.map((act) => (
            <ActivityCard key={act.id} activity={act} />
          ))}
        </div>
      </section>

      {/* "Best Time to Visit" Timeline */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-navy-900">
              Best Time to Visit Today
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Hourly safety windows based on solar exposure and tidal height
            </p>
          </div>
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Optimal: 06:00 AM - 10:00 AM & 04:30 PM - 07:00 PM
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 pt-2">
          {beach.weather?.hourly?.map((h, i) => (
            <div key={i} className="p-3 rounded-2xl border border-slate-100 bg-slate-50 text-center space-y-1">
              <span className="text-xs font-bold text-slate-500 block">{h.time}</span>
              <span className="text-sm font-extrabold text-navy-900 block">{h.temp}°C</span>
              <span className="text-[10px] font-semibold text-slate-600 block">{h.cond}</span>
              <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full mt-1 ${
                h.uv >= 8 ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
              }`}>
                UV {h.uv}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 24-Hour Trend Charts */}
      <TrendChart beach={beach} />

      {/* Mandatory Safety Disclaimer Notice */}
      <div className="bg-slate-100 border border-slate-200 rounded-2xl p-5 flex items-center gap-4 text-slate-700 text-xs font-medium">
        <Info className="w-6 h-6 text-slate-500 shrink-0" />
        <p className="leading-relaxed">
          <strong className="text-navy-900">Mandatory Safety Notice:</strong> Conditions can change quickly. Always follow local warnings and lifeguard instructions. Never swim alone or outside patrolled beach zones.
        </p>
      </div>
    </div>
  );
}
