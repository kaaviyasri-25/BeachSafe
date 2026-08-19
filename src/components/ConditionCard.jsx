import React from 'react';

export default function ConditionCard({ icon: Icon, title, value, detail, status, statusColor = 'sky' }) {
  const badgeColorMap = {
    green: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    sky: 'bg-sky-50 text-sky-700 border-sky-200',
    amber: 'bg-amber-50 text-amber-700 border-amber-200',
    rose: 'bg-rose-50 text-rose-700 border-rose-200',
    slate: 'bg-slate-100 text-slate-700 border-slate-200',
  };

  const badgeStyle = badgeColorMap[statusColor] || badgeColorMap.sky;

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-card-hover transition-all duration-200 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-ocean-50 text-ocean-600 flex items-center justify-center">
              <Icon className="w-5 h-5" />
            </div>
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {title}
            </h3>
          </div>
          {status && (
            <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${badgeStyle}`}>
              {status}
            </span>
          )}
        </div>

        <div className="mt-1">
          <div className="text-2xl font-bold text-navy-900 tracking-tight">
            {value}
          </div>
          {detail && (
            <p className="mt-1 text-xs text-slate-500 leading-relaxed">
              {detail}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
