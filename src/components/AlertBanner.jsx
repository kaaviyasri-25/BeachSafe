import React from 'react';
import { AlertTriangle, ShieldCheck, AlertOctagon, Info } from 'lucide-react';

export default function AlertBanner({ alerts = [] }) {
  if (!alerts || alerts.length === 0) {
    return (
      <div className="bg-emerald-50/80 border border-emerald-200/80 rounded-2xl p-4 flex items-center gap-3.5 text-emerald-900 shadow-2xs">
        <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div>
          <h4 className="text-sm font-bold flex items-center gap-2">
            No Active Safety Alerts
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-200/60 text-emerald-800 uppercase">
              ALL CLEAR
            </span>
          </h4>
          <p className="text-xs text-emerald-700 mt-0.5">
            Standard coastal vigilance applies. Maintain awareness of lifeguard flags and water boundaries.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {alerts.map((alert) => {
        const isWarning = alert.severity === 'Warning' || alert.severity === 'Critical';
        const isCaution = alert.severity === 'Caution';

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
          <div key={alert.id} className={`border rounded-2xl p-4.5 flex items-start gap-4 ${bgClass} shadow-2xs`}>
            <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center shrink-0 mt-0.5`}>
              <IconComponent className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between gap-2 flex-wrap mb-1">
                <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-white/80 border border-black/5">
                  {alert.severity}: {alert.type}
                </span>
                <span className="text-[11px] text-slate-500 font-medium">
                  Issued: {alert.issuedTime}
                </span>
              </div>
              <h4 className="text-sm font-bold text-slate-900 mt-1">
                {alert.title}
              </h4>
              <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                {alert.message}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
