import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import { Waves, Wind, Navigation, Sun } from 'lucide-react';

export default function TrendChart({ beach }) {
  const [activeTab, setActiveTab] = useState('waves');

  const waveData = beach?.waves?.hourlyTrend || [];
  const windData = beach?.wind?.hourlyTrend || [];
  const tideData = beach?.tide?.timeline || [];
  const weatherData = beach?.weather?.hourly || [];

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
      <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
        <div>
          <h3 className="text-lg font-bold text-navy-900">
            24-Hour Ocean & Climate Trends
          </h3>
          <p className="text-xs text-slate-500">
            Predictive hourly breakdown for wave swell, wind velocity, water levels & temp
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="inline-flex bg-slate-100 p-1 rounded-xl gap-1">
          <button
            onClick={() => setActiveTab('waves')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'waves'
                ? 'bg-white text-ocean-600 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Waves className="w-3.5 h-3.5" />
            Waves
          </button>
          <button
            onClick={() => setActiveTab('wind')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'wind'
                ? 'bg-white text-ocean-600 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Wind className="w-3.5 h-3.5" />
            Wind
          </button>
          <button
            onClick={() => setActiveTab('tide')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'tide'
                ? 'bg-white text-ocean-600 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Navigation className="w-3.5 h-3.5" />
            Tide
          </button>
          <button
            onClick={() => setActiveTab('weather')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'weather'
                ? 'bg-white text-ocean-600 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
            Temp
          </button>
        </div>
      </div>

      {/* Chart Canvas Area */}
      <div className="h-64 w-full">
        {activeTab === 'waves' && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={waveData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="waveGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0066cc" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#0066cc" stopOpacity={0.0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="time" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} unit="m" />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                formatter={(val) => [`${val} m`, 'Wave Height']}
              />
              <Area type="monotone" dataKey="height" stroke="#0066cc" strokeWidth={3} fillOpacity={1} fill="url(#waveGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        )}

        {activeTab === 'wind' && (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={windData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="time" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} unit=" kts" />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
              />
              <Line type="monotone" dataKey="speed" name="Wind Speed (kts)" stroke="#0d9488" strokeWidth={3} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="gust" name="Gust (kts)" stroke="#d97706" strokeWidth={2} strokeDasharray="5 5" />
            </LineChart>
          </ResponsiveContainer>
        )}

        {activeTab === 'tide' && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={tideData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="tideGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#14b8a6" stopOpacity={0.0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="time" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} unit="m" />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                formatter={(val) => [`${val} m`, 'Tide Water Level']}
              />
              <Area type="natural" dataKey="level" stroke="#14b8a6" strokeWidth={3} fillOpacity={1} fill="url(#tideGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        )}

        {activeTab === 'weather' && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weatherData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="time" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} unit="°C" />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                formatter={(val) => [`${val} °C`, 'Temperature']}
              />
              <Bar dataKey="temp" fill="#0066cc" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
