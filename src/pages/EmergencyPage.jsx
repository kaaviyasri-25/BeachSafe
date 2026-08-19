import React, { useState, useEffect } from 'react';
import { ShieldAlert, Phone, PhoneOff, Hospital, Shield, LifeBuoy, Info, CheckCircle2 } from 'lucide-react';
import { getEmergencyContacts } from '../services/beachService';
import SkeletonLoader from '../components/SkeletonLoader';

export default function EmergencyPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const result = await getEmergencyContacts();
        setData(result);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  if (loading) return <SkeletonLoader type="dashboard" />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-navy-900 via-navy-800 to-ocean-900 text-white rounded-3xl p-6 sm:p-8 shadow-lg space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-white/10 border border-white/20 px-3 py-1 rounded-full w-fit text-sky-300 backdrop-blur-md">
          <ShieldAlert className="w-4 h-4 text-rose-400" />
          <span>Coastal Safety & Emergency Directory</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
          Emergency Services Directory
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl font-medium leading-relaxed">
          Official contact channels for coastal rescue, marine life guard stations, medical response teams, and security police.
        </p>
      </div>

      {/* Directory Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {data?.services?.map((svc) => (
          <div
            key={svc.id}
            className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-card-hover transition-all flex flex-col justify-between space-y-5"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-slate-100 text-navy-900">
                  {svc.type}
                </span>
                <span className="text-xs text-emerald-700 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
                  Availability: {svc.available}
                </span>
              </div>

              <h3 className="text-lg font-bold text-navy-900">
                {svc.name}
              </h3>
            </div>

            {/* Contact Display Area */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
                Primary Contact
              </span>

              {svc.phoneVerified && svc.phone ? (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5 text-base font-mono font-bold text-navy-900">
                    <Phone className="w-4 h-4 text-ocean-600 shrink-0" />
                    <span>{svc.phone}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    Official Line
                  </span>
                </div>
              ) : (
                <div className="space-y-1 pt-0.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                    <PhoneOff className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>Contact information unavailable</span>
                  </div>
                  <p className="text-[11px] text-slate-500 font-medium pl-6">
                    Check your local emergency services
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Subtle Regulatory Footer Disclaimer */}
      <div className="bg-slate-100 border border-slate-200 rounded-2xl p-4 flex items-center gap-3 text-slate-600 text-xs font-medium">
        <Info className="w-5 h-5 text-slate-400 shrink-0" />
        <p className="leading-relaxed">
          {data?.disclaimer || "Emergency information may vary by location. Always follow official local emergency guidance."}
        </p>
      </div>
    </div>
  );
}
