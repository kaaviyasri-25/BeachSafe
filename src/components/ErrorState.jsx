import React from 'react';
import { AlertCircle, RefreshCw, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ErrorState({ message = 'Unable to load beach conditions.', onRetry }) {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center p-6 text-center">
      <div className="w-16 h-16 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mb-4 shadow-sm">
        <AlertCircle className="w-8 h-8" />
      </div>
      <h3 className="text-xl font-bold text-navy-900 mb-2">
        Data Connection Disrupted
      </h3>
      <p className="text-sm text-slate-600 max-w-md mb-6 leading-relaxed">
        {message} Please ensure your internet connection is active or try selecting another beach location.
      </p>

      <div className="flex items-center gap-3 flex-wrap justify-center">
        {onRetry && (
          <button
            onClick={onRetry}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-ocean-600 text-white font-semibold text-sm hover:bg-ocean-700 transition-colors shadow-sm"
          >
            <RefreshCw className="w-4 h-4" />
            Retry Connection
          </button>
        )}
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-navy-900 font-semibold text-sm hover:bg-slate-50 transition-colors"
        >
          <Compass className="w-4 h-4" />
          Choose Another Beach
        </Link>
      </div>
    </div>
  );
}
