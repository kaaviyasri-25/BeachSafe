import React from 'react';
import { Bell, X, AlertTriangle, AlertOctagon, Info, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function NotificationDrawer({ isOpen, onClose, notifications = [], onClearAll }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/30 backdrop-blur-xs flex justify-end">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-ocean-100 text-ocean-700 flex items-center justify-center">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-navy-900">
                Coastal Safety Alerts
              </h3>
              <p className="text-xs text-slate-500">
                Real-time marine advisories & swell warnings
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {notifications.length > 0 ? (
            notifications.map((n) => {
              const isWarning = n.severity === 'Warning' || n.severity === 'Critical';
              const isCaution = n.severity === 'Caution';

              const IconComponent = isWarning ? AlertOctagon : isCaution ? AlertTriangle : Info;
              const badgeClass = isWarning
                ? 'bg-rose-100 text-rose-800'
                : isCaution
                ? 'bg-amber-100 text-amber-800'
                : 'bg-sky-100 text-sky-800';

              return (
                <div key={n.id} className="p-4 rounded-2xl border border-slate-100 bg-white hover:border-slate-200 transition-colors space-y-2 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase ${badgeClass}`}>
                      {n.severity} • {n.beachName || 'Coastwide'}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">
                      {n.issuedTime}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-navy-900 flex items-center gap-1.5">
                    <IconComponent className="w-4 h-4 text-slate-600" />
                    {n.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {n.message}
                  </p>
                </div>
              );
            })
          ) : (
            <div className="py-16 text-center text-slate-400 space-y-3">
              <CheckCircle2 className="w-12 h-12 mx-auto text-emerald-500 opacity-60" />
              <p className="text-sm font-semibold text-slate-600">All Clear on the Coasts</p>
              <p className="text-xs max-w-xs mx-auto">No urgent rip current or weather warnings currently active.</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between gap-3">
          <button
            onClick={onClearAll}
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
          >
            Clear Notifications
          </button>
          <Link
            to="/notifications"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-ocean-600 text-white font-semibold text-xs hover:bg-ocean-700 transition-colors"
          >
            View All Advisories
          </Link>
        </div>
      </div>
    </div>
  );
}
