import React from 'react';
import { Waves, Zap, Footprints, Users, Compass, Fish, Camera } from 'lucide-react';

const ICON_MAP = {
  Waves,
  Zap,
  Footprints,
  Users,
  Compass,
  Fish,
  Camera,
};

export default function ActivityCard({ activity }) {
  const IconComponent = ICON_MAP[activity.icon] || Waves;

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-card-hover transition-all duration-200 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-ocean-50 text-ocean-600 flex items-center justify-center">
              <IconComponent className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-base font-bold text-navy-900 leading-tight">
                {activity.name}
              </h4>
              <span className="text-xs font-semibold text-slate-400">
                Score: {activity.score}/100
              </span>
            </div>
          </div>

          <span className={`text-xs font-bold px-3 py-1 rounded-full border shadow-2xs ${activity.bgClass}`}>
            {activity.status}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-100 rounded-full h-2 mb-3 overflow-hidden">
          <div
            className={`h-2 rounded-full transition-all duration-500 ${
              activity.score >= 80
                ? 'bg-emerald-500'
                : activity.score >= 60
                ? 'bg-ocean-600'
                : activity.score >= 40
                ? 'bg-amber-500'
                : 'bg-rose-500'
            }`}
            style={{ width: `${activity.score}%` }}
          />
        </div>

        <p className="text-xs text-slate-600 leading-normal">
          {activity.reason}
        </p>
      </div>
    </div>
  );
}
