import React from 'react';

export default function SkeletonLoader({ type = 'dashboard' }) {
  if (type === 'card') {
    return (
      <div className="bg-white rounded-2xl p-5 border border-slate-100 animate-pulse space-y-3">
        <div className="flex items-center justify-between">
          <div className="w-24 h-4 bg-slate-200 rounded-md" />
          <div className="w-12 h-4 bg-slate-200 rounded-full" />
        </div>
        <div className="w-32 h-8 bg-slate-200 rounded-md" />
        <div className="w-full h-3 bg-slate-100 rounded-md" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-pulse">
      {/* Header skeleton */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-100">
        <div className="space-y-2">
          <div className="w-64 h-8 bg-slate-200 rounded-lg" />
          <div className="w-40 h-4 bg-slate-100 rounded-md" />
        </div>
        <div className="w-32 h-10 bg-slate-200 rounded-xl" />
      </div>

      {/* Hero Score + Insight grid skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-2xl border border-slate-100 flex flex-col items-center justify-center space-y-4">
          <div className="w-40 h-40 rounded-full bg-slate-200" />
          <div className="w-28 h-6 bg-slate-200 rounded-full" />
        </div>
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 space-y-4">
          <div className="w-48 h-6 bg-slate-200 rounded-md" />
          <div className="w-full h-20 bg-slate-100 rounded-xl" />
          <div className="grid grid-cols-2 gap-4">
            <div className="h-16 bg-slate-100 rounded-xl" />
            <div className="h-16 bg-slate-100 rounded-xl" />
          </div>
        </div>
      </div>

      {/* Grid skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3, 4, 5, 6].map(i => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-slate-100 h-32 space-y-3">
            <div className="w-24 h-4 bg-slate-200 rounded" />
            <div className="w-32 h-8 bg-slate-200 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}
