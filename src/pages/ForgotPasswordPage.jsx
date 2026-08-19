import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Waves, Mail, ArrowRight, CheckCircle2, ChevronLeft, AlertCircle, Sparkles, ShieldCheck, Activity, Radio } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 400);
  };

  return (
    <div className="h-screen w-full bg-slate-50 flex flex-col md:flex-row overflow-hidden font-sans">
      {/* LEFT SIDE — Full-Bleed Realistic Beach Photography Hero */}
      <div 
        className="md:w-1/2 h-48 md:h-full relative flex flex-col justify-between p-6 sm:p-10 lg:p-14 text-white shrink-0 bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url('/images/beach-hero.jpg')` }}
      >
        {/* Dark Navy Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-900/75 to-navy-900/85 pointer-events-none" />

        {/* Top Branding */}
        <div className="relative z-10 flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-ocean-600 text-white flex items-center justify-center shadow-lg shadow-ocean-600/30 group-hover:scale-105 transition-transform">
              <Waves className="w-6 h-6" />
            </div>
            <div>
              <span className="text-2xl font-black text-white tracking-tight flex items-center gap-1">
                Beach<span className="text-sky-400">Safe</span>
              </span>
              <span className="text-[10px] text-sky-200 font-bold block uppercase tracking-wider -mt-1">
                RECREATION INTELLIGENCE
              </span>
            </div>
          </Link>

          <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-sky-300 text-xs font-bold backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Real-Time Coastal Safety</span>
          </div>
        </div>

        {/* Headline */}
        <div className="relative z-10 max-w-lg space-y-4 my-auto hidden md:block">
          <h1 className="text-3xl lg:text-4xl xl:text-5xl font-normal text-white leading-tight tracking-tight">
            Account Access <br />
            & Password <br />
            <strong className="font-extrabold bg-gradient-to-r from-sky-300 via-teal-200 to-emerald-300 bg-clip-text text-transparent">
              Recovery.
            </strong>
          </h1>

          <p className="text-xs lg:text-sm text-slate-200 font-medium leading-relaxed max-w-md">
            Enter your registered email address and we will dispatch a secure link to reset your account credentials.
          </p>
        </div>

        {/* Glass Indicators */}
        <div className="relative z-10 hidden md:grid grid-cols-3 gap-3 pt-4 border-t border-white/15">
          <div className="bg-white/10 backdrop-blur-md border border-white/15 p-3 rounded-2xl">
            <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Safety Score</span>
            </div>
            <span className="text-[11px] text-slate-200 font-medium block">
              Continuous Monitoring
            </span>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/15 p-3 rounded-2xl">
            <div className="flex items-center gap-1.5 text-sky-300 text-xs font-bold mb-1">
              <Activity className="w-4 h-4" />
              <span>7 Activity Models</span>
            </div>
            <span className="text-[11px] text-slate-200 font-medium block">
              Recreation Models
            </span>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/15 p-3 rounded-2xl">
            <div className="flex items-center gap-1.5 text-teal-300 text-xs font-bold mb-1">
              <Radio className="w-4 h-4" />
              <span>Real-Time</span>
            </div>
            <span className="text-[11px] text-slate-200 font-medium block">
              Live Marine Telemetry
            </span>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE — Viewport-Fitted Password Recovery Form */}
      <div className="md:w-1/2 h-full bg-white p-6 sm:p-12 lg:p-16 flex flex-col justify-center overflow-y-auto">
        <div className="max-w-[440px] w-full mx-auto space-y-7">
          <div>
            <h2 className="text-3xl font-black text-navy-900 tracking-tight">
              Reset password
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-500 font-medium">
              Enter your email address to receive reset instructions
            </p>
          </div>

          {/* Success Banner */}
          {submitted ? (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 p-6 rounded-2xl space-y-3 text-center">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-emerald-950">
                Reset Link Sent!
              </h3>
              <p className="text-xs text-emerald-800 leading-relaxed font-medium">
                We have dispatched a password reset link to <strong className="font-bold text-navy-900">{email}</strong>. Check your inbox.
              </p>

              <div className="pt-2 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-bold text-ocean-600 hover:text-ocean-700 underline"
                >
                  Didn't receive email? Try again
                </button>
                <Link
                  to="/login"
                  className="w-full h-[52px] px-5 bg-ocean-600 text-white font-bold text-sm rounded-xl hover:bg-ocean-700 transition-colors shadow-sm flex items-center justify-center"
                >
                  Return to Sign In
                </Link>
              </div>
            </div>
          ) : (
            <>
              {/* Error Alert */}
              {error && (
                <div className="bg-rose-50 border border-rose-200 text-rose-800 p-4 rounded-2xl text-xs font-semibold flex items-start gap-3 shadow-2xs">
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Validation Error</p>
                    <p className="mt-0.5">{error}</p>
                  </div>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-navy-900 outline-none focus:ring-2 focus:ring-ocean-500 focus:bg-white transition-all"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-[52px] px-5 bg-ocean-600 text-white font-bold text-sm rounded-xl hover:bg-ocean-700 transition-colors shadow-md shadow-ocean-600/20 flex items-center justify-center gap-2.5 disabled:opacity-75"
                >
                  {loading ? (
                    <span>Sending Reset Link...</span>
                  ) : (
                    <>
                      <span>Send Reset Link</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="text-center pt-4 border-t border-slate-100">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-navy-900 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back to Sign in</span>
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
