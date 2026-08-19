import React from 'react';
import { ShieldCheck, Info, AlertTriangle, ShieldAlert } from 'lucide-react';

export default function ScoreRing({ score = 0, band, size = 'lg', showDetails = true }) {
  const safeScore = Math.max(0, Math.min(100, score));
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (safeScore / 100) * circumference;

  const iconMap = {
    ShieldCheck: ShieldCheck,
    Info: Info,
    AlertTriangle: AlertTriangle,
    ShieldAlert: ShieldAlert,
  };

  const IconComponent = band?.iconName ? iconMap[band.iconName] || ShieldCheck : ShieldCheck;

  const dimensions = size === 'sm' ? 'w-24 h-24' : size === 'md' ? 'w-36 h-36' : 'w-44 h-44';
  const strokeWidth = size === 'sm' ? 8 : 12;
  const fontSize = size === 'sm' ? 'text-2xl' : size === 'md' ? 'text-3xl' : 'text-5xl';

  return (
    <div className="flex flex-col items-center justify-center">
      <div className={`relative ${dimensions} flex items-center justify-center`}>
        {/* SVG Circle Progress Ring */}
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
          <circle
            cx="60"
            cy="60"
            r={radius}
            stroke="#e2e8f0"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          <circle
            cx="60"
            cy="60"
            r={radius}
            stroke={band?.ringColor || '#16a34a'}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-1000 ease-out"
          />
        </svg>

        {/* Center Numeric Score & Label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-2">
          <span className={`${fontSize} font-extrabold text-navy-900 tracking-tight`}>
            {safeScore}
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            Out of 100
          </span>
        </div>
      </div>

      {/* Explicit Text Label alongside Color Indicator */}
      {showDetails && band && (
        <div className="mt-3 flex flex-col items-center">
          <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold shadow-sm ${band.badgeClass}`}>
            <IconComponent className="w-4 h-4" />
            <span>{band.label.toUpperCase()} STATUS</span>
          </div>
          <p className="mt-1 text-xs text-slate-500 text-center max-w-[200px] font-medium">
            {band.description}
          </p>
        </div>
      )}
    </div>
  );
}
