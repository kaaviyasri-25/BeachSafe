import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Phone,
  Hospital,
  Shield,
  LifeBuoy,
  ChevronLeft,
  Calendar,
  Layers,
  Sparkles,
  Info
} from 'lucide-react';
import { getBeachById } from '../services/beachService';
import SkeletonLoader from '../components/SkeletonLoader';
import ErrorState from '../components/ErrorState';

export default function BeachDetails() {
  const { id } = useParams();
  const [beach, setBeach] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    async function loadData() {
      try {
        const data = await getBeachById(id || 'marina-beach');
        setBeach(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [id]);

  if (loading) return <SkeletonLoader type="dashboard" />;
  if (error || !beach) return <ErrorState message={error || "Beach details not found."} />;

  const facilities = beach.facilities || {};

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Back Link */}
      <div>
        <Link
          to={`/beach/${beach.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-ocean-600 hover:text-ocean-700 bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-2xs"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Safety Dashboard
        </Link>
      </div>

      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm flex flex-col md:flex-row justify-between gap-6">
        <div className="space-y-3">
          <span className="text-xs font-bold text-ocean-600 uppercase tracking-wider">
            Comprehensive Beach Dossier
          </span>
          <h1 className="text-3xl font-black text-navy-900">
            {beach.name} Specifications
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
            {beach.description}
          </p>
        </div>

        <div className="flex flex-col items-end justify-center bg-slate-50 p-4 rounded-2xl border border-slate-100 shrink-0">
          <span className="text-[10px] uppercase font-bold text-slate-400">Safety Index</span>
          <span className="text-3xl font-black text-navy-900">{beach.score}/100</span>
          <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full mt-1 ${beach.band.badgeClass}`}>
            {beach.band.label}
          </span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-1 overflow-x-auto">
        {['overview', 'oceanography', 'facilities', 'emergency'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs capitalize transition-all whitespace-nowrap ${
              activeTab === tab
                ? 'bg-navy-900 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {tab === 'oceanography' ? 'Hydrography & Climate' : tab}
          </button>
        ))}
      </div>

      {/* Tab 1: Overview */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-navy-900">Location & Coordinates</h3>
            <div className="space-y-2 text-xs text-slate-600">
              <p><strong>Region:</strong> {beach.region}</p>
              <p><strong>District:</strong> {beach.location}</p>
              <p><strong>Geographic Coordinates:</strong> {beach.coordinates.lat}° N, {beach.coordinates.lng}° E</p>
              <p><strong>Peak Crowd Hours:</strong> {beach.peakCrowdHours}</p>
              <p><strong>Known Hazard Zones:</strong> {beach.riskLevel}</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-navy-900">Popular Recreational Activities</h3>
            <div className="flex flex-wrap gap-2">
              {beach.popularActivities.map((act, i) => (
                <span key={i} className="px-3 py-1.5 rounded-xl bg-ocean-50 text-ocean-700 text-xs font-bold border border-ocean-100">
                  {act}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Hydrography & Climate */}
      {activeTab === 'oceanography' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-6">
          <h3 className="text-base font-bold text-navy-900">Oceanographic Parameters</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
              <span className="text-slate-400 font-bold uppercase text-[10px]">Wave Height</span>
              <p className="text-lg font-bold text-navy-900">{beach.waves?.waveHeightM} m ({beach.waves?.waveHeightFt} ft)</p>
              <p className="text-slate-500">Period: {beach.waves?.wavePeriodSec}s • Swell: {beach.waves?.swellHeightM}m</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
              <span className="text-slate-400 font-bold uppercase text-[10px]">Wind Velocity</span>
              <p className="text-lg font-bold text-navy-900">{beach.wind?.speedKnots} knots</p>
              <p className="text-slate-500">Gusts: {beach.wind?.gustKnots} kts • Vector: {beach.wind?.direction}</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
              <span className="text-slate-400 font-bold uppercase text-[10px]">Microbiological Quality</span>
              <p className="text-lg font-bold text-navy-900">{beach.waterQuality?.rating}</p>
              <p className="text-slate-500">Bacteria: {beach.waterQuality?.enterococciCfu} CFU/100ml</p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Facilities Checklist */}
      {activeTab === 'facilities' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-6">
          <h3 className="text-base font-bold text-navy-900">Amenities & Safety Infrastructure</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Object.entries(facilities).map(([key, item]) => (
              <div key={key} className="p-4 rounded-2xl border border-slate-100 bg-slate-50 flex items-start gap-3">
                {item.available ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <h4 className="text-xs font-extrabold uppercase text-navy-900">{key}</h4>
                  <p className="text-xs text-slate-600 mt-0.5">{item.note || (item.available ? 'Available' : 'Not available')}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Emergency Contacts */}
      {activeTab === 'emergency' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-6">
          <div className="space-y-3">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <Hospital className="w-5 h-5 text-ocean-600 shrink-0" />
                <div>
                  <h4 className="font-bold text-navy-900">Nearest Hospital</h4>
                  <p className="text-slate-500">{beach.nearestHospital}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="font-mono text-emerald-800 font-bold bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                  Ambulance: 108
                </span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-ocean-600 shrink-0" />
                <div>
                  <h4 className="font-bold text-navy-900">Coastal Police Station</h4>
                  <p className="text-slate-500">{beach.policeStation}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="font-mono text-emerald-800 font-bold bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                  Police Helpline: 112
                </span>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-100 border border-slate-200 text-[11px] text-slate-600 font-medium">
            Emergency information may vary by location. Always follow official local emergency guidance.
          </div>
        </div>
      )}
    </div>
  );
}
