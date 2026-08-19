import React, { useState, useEffect } from 'react';
import { Columns, Check, X, ShieldCheck, Waves, Wind, Droplets, Users, LifeBuoy, ArrowRight } from 'lucide-react';
import { getAllBeaches } from '../services/beachService';
import { Link } from 'react-router-dom';
import SkeletonLoader from '../components/SkeletonLoader';

export default function ComparePage() {
  const [allBeaches, setAllBeaches] = useState([]);
  const [selectedIds, setSelectedIds] = useState(['marina-beach', 'elliots-beach', 'kovalam-beach']);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await getAllBeaches();
        setAllBeaches(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const handleSelectBeach = (index, newId) => {
    const updated = [...selectedIds];
    updated[index] = newId;
    setSelectedIds(updated);
  };

  const selectedBeaches = selectedIds.map(id => allBeaches.find(b => b.id === id)).filter(Boolean);

  if (loading) return <SkeletonLoader type="dashboard" />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold text-ocean-600 uppercase tracking-wider">
          <Columns className="w-4 h-4 text-ocean-600" />
          <span>Multi-Beach Decision Engine</span>
        </div>
        <h1 className="text-3xl font-black text-navy-900">
          Compare Beach Conditions
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-2xl font-medium">
          Compare safety scores, wave energy, wind vectors, water quality, and activity suitability side-by-side.
        </p>
      </div>

      {/* Selectors Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[0, 1, 2].map((idx) => (
          <div key={idx} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-2xs space-y-2">
            <label className="text-[10px] font-extrabold uppercase text-slate-400 block">
              Beach Slot #{idx + 1}
            </label>
            <select
              value={selectedIds[idx] || ''}
              onChange={(e) => handleSelectBeach(idx, e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 text-sm font-bold text-navy-900 bg-slate-50 outline-none focus:ring-2 focus:ring-ocean-500"
            >
              {allBeaches.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name} ({b.score}/100)
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      {/* Desktop Matrix Table */}
      <div className="hidden md:block bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="p-4 font-extrabold text-slate-500 uppercase tracking-wider w-1/4">Feature / Metric</th>
              {selectedBeaches.map((b) => (
                <th key={b.id} className="p-4 font-black text-navy-900 text-sm w-1/4">
                  <Link to={`/beach/${b.id}`} className="hover:text-ocean-600 flex items-center justify-between">
                    <span>{b.name}</span>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium">
            {/* Score Band */}
            <tr>
              <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Overall Safety Score</td>
              {selectedBeaches.map((b) => (
                <td key={b.id} className="p-4">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full border ${b.band.badgeClass}`}>
                    {b.score}/100 • {b.band.label}
                  </span>
                </td>
              ))}
            </tr>

            {/* Waves */}
            <tr>
              <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Wave Swell Height</td>
              {selectedBeaches.map((b) => (
                <td key={b.id} className="p-4 font-bold text-navy-900">
                  {b.waveSummary}
                </td>
              ))}
            </tr>

            {/* Wind */}
            <tr>
              <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Wind Speed & Vector</td>
              {selectedBeaches.map((b) => (
                <td key={b.id} className="p-4 font-bold text-navy-900">
                  {b.windSummary}
                </td>
              ))}
            </tr>

            {/* Water Quality */}
            <tr>
              <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Water Quality Rating</td>
              {selectedBeaches.map((b) => (
                <td key={b.id} className="p-4 font-bold text-emerald-700">
                  {b.waterQualitySummary || 'Good Clean Quality'}
                </td>
              ))}
            </tr>

            {/* Lifeguards */}
            <tr>
              <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Lifeguard Coverage</td>
              {selectedBeaches.map((b) => (
                <td key={b.id} className="p-4 text-slate-800">
                  {b.lifeguardStations} Active Patrol Towers
                </td>
              ))}
            </tr>

            {/* Crowd Level */}
            <tr>
              <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Peak Visitors</td>
              {selectedBeaches.map((b) => (
                <td key={b.id} className="p-4 text-slate-600">
                  {b.peakCrowdHours}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Cards */}
      <div className="md:hidden space-y-4">
        {selectedBeaches.map((b) => (
          <div key={b.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-navy-900">{b.name}</h3>
              <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${b.band.badgeClass}`}>
                {b.score}/100 • {b.band.label}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-3 rounded-xl">
              <div>
                <span className="text-slate-400 font-bold block text-[9px] uppercase">Waves</span>
                <span className="font-semibold text-slate-800">{b.waveSummary}</span>
              </div>
              <div>
                <span className="text-slate-400 font-bold block text-[9px] uppercase">Wind</span>
                <span className="font-semibold text-slate-800">{b.windSummary}</span>
              </div>
            </div>

            <Link
              to={`/beach/${b.id}`}
              className="w-full py-2 px-3 rounded-xl bg-ocean-600 text-white font-bold text-xs flex items-center justify-center gap-1"
            >
              <span>Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
