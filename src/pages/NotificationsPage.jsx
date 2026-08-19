import React, { useState } from 'react';
import { Bell, AlertTriangle, AlertOctagon, Info, CheckCircle2, ShieldCheck, Filter } from 'lucide-react';

export default function NotificationsPage() {
  const [filterSeverity, setFilterSeverity] = useState('all');

  const alerts = [
    {
      id: 'n-1',
      beachName: 'Marina Beach',
      severity: 'Warning',
      type: 'Rip Current Hazard',
      title: 'Strong Rip Current Alert',
      message: 'Persistent strong undercurrents detected near South Lighthouse breakwater. Non-swimmers must stay out of deep surf.',
      issuedTime: 'Today at 07:00 AM'
    },
    {
      id: 'n-2',
      beachName: 'Mahabalipuram Beach',
      severity: 'Warning',
      type: 'Shore Break & Rock Hazard',
      title: 'Heavy Wave Dump near Temple Rocks',
      message: 'Steep beach gradient causing sharp shorebreak waves. Avoid swimming within 100m of temple rock barriers.',
      issuedTime: 'Today at 07:45 AM'
    },
    {
      id: 'n-3',
      beachName: 'Kovalam Beach',
      severity: 'Caution',
      type: 'High Swell Set',
      title: 'Mid-afternoon Swell Increase',
      message: 'Offshore swell height expected to reach 1.6m by 03:00 PM. Beginner surfers advised to stay within bay shallow line.',
      issuedTime: 'Today at 08:30 AM'
    },
    {
      id: 'n-4',
      beachName: 'Elliot’s Beach',
      severity: 'Info',
      type: 'Normal Operations',
      title: 'Lifeguard Patrol Active',
      message: 'Lifeguards on duty from 06:00 AM to 07:00 PM. Yellow flag flying: Swim only in designated green zone.',
      issuedTime: 'Today at 06:00 AM'
    }
  ];

  const filtered = alerts.filter(a => {
    if (filterSeverity === 'warning') return a.severity === 'Warning' || a.severity === 'Critical';
    if (filterSeverity === 'caution') return a.severity === 'Caution';
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold text-ocean-600 uppercase tracking-wider">
          <Bell className="w-4 h-4 text-ocean-600" />
          <span>Real-Time Advisory Feed</span>
        </div>
        <h1 className="text-3xl font-black text-navy-900">
          Coastal Safety Advisories
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-2xl font-medium">
          Comprehensive log of active marine weather alerts, high wave warnings, and lifeguard bulletins.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl w-fit">
        <button
          onClick={() => setFilterSeverity('all')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            filterSeverity === 'all' ? 'bg-white text-navy-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          All Bulletins ({alerts.length})
        </button>
        <button
          onClick={() => setFilterSeverity('warning')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            filterSeverity === 'warning' ? 'bg-rose-500 text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Warnings & Hazards
        </button>
        <button
          onClick={() => setFilterSeverity('caution')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            filterSeverity === 'caution' ? 'bg-amber-500 text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Cautions
        </button>
      </div>

      {/* Advisories Grid */}
      <div className="space-y-4">
        {filtered.map((item) => {
          const isWarning = item.severity === 'Warning' || item.severity === 'Critical';
          const isCaution = item.severity === 'Caution';

          const bgClass = isWarning
            ? 'bg-rose-50 border-rose-200 text-rose-950'
            : isCaution
            ? 'bg-amber-50 border-amber-200 text-amber-950'
            : 'bg-sky-50 border-sky-200 text-sky-950';

          const iconBg = isWarning
            ? 'bg-rose-100 text-rose-700'
            : isCaution
            ? 'bg-amber-100 text-amber-700'
            : 'bg-sky-100 text-sky-700';

          const IconComponent = isWarning ? AlertOctagon : isCaution ? AlertTriangle : Info;

          return (
            <div key={item.id} className={`p-6 rounded-3xl border flex items-start gap-4 ${bgClass} shadow-2xs`}>
              <div className={`w-12 h-12 rounded-2xl ${iconBg} flex items-center justify-center shrink-0 mt-0.5`}>
                <IconComponent className="w-6 h-6" />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-white/80 border border-black/5">
                    {item.severity} • {item.beachName}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    Issued: {item.issuedTime}
                  </span>
                </div>
                <h3 className="text-base font-bold text-navy-900 pt-1">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {item.message}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
