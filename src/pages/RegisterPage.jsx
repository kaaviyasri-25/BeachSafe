import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Waves, User, Mail, Lock, Eye, EyeOff, ArrowRight, AlertCircle, Sparkles, ShieldCheck, Activity, Radio } from 'lucide-react';
import { register } from '../services/authService';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const validate = () => {
    if (!name.trim()) {
      setError('Please enter your full name.');
      return false;
    }
    if (!email.trim()) {
      setError('Please enter your email address.');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return false;
    }
    if (!password) {
      setError('Please enter a password.');
      return false;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return false;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match. Please verify your entries.');
      return false;
    }
    if (!termsAccepted) {
      setError('You must accept the Terms & Conditions to create an account.');
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!validate()) return;

    setLoading(true);
    setTimeout(() => {
      const result = register(name, email, password);
      setLoading(false);

      if (result.success) {
        navigate('/', { replace: true });
      } else {
        setError(result.message || 'Registration failed.');
      }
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
            Join thousands <br />
            checking safety before <br />
            <strong className="font-extrabold bg-gradient-to-r from-sky-300 via-teal-200 to-emerald-300 bg-clip-text text-transparent">
              heading to the shore.
            </strong>
          </h1>

          <p className="text-xs lg:text-sm text-slate-200 font-medium leading-relaxed max-w-md">
            Create an account to save your preferred coastal locations, track custom swim alerts, and compare ocean conditions across regions.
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
              Weighted Safety Band
            </span>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/15 p-3 rounded-2xl">
            <div className="flex items-center gap-1.5 text-sky-300 text-xs font-bold mb-1">
              <Activity className="w-4 h-4" />
              <span>7 Activity Models</span>
            </div>
            <span className="text-[11px] text-slate-200 font-medium block">
              Personalized Recreation
            </span>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/15 p-3 rounded-2xl">
            <div className="flex items-center gap-1.5 text-teal-300 text-xs font-bold mb-1">
              <Radio className="w-4 h-4" />
              <span>Real-Time</span>
            </div>
            <span className="text-[11px] text-slate-200 font-medium block">
              Ocean & Marine Feed
            </span>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE — Viewport-Fitted Registration Form */}
      <div className="md:w-1/2 h-full bg-white p-6 sm:p-10 lg:p-14 flex flex-col justify-center overflow-y-auto">
        <div className="max-w-[440px] w-full mx-auto space-y-6">
          <div>
            <h2 className="text-3xl font-black text-navy-900 tracking-tight">
              Create your account
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-500 font-medium">
              Start monitoring live beach safety & marine advisories
            </p>
          </div>

          {/* Validation Error Alert */}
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
          <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
            {/* Full Name */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Full Name
              </label>
              <div className="relative">
                <User className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Morgan"
                  className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-navy-900 outline-none focus:ring-2 focus:ring-ocean-500 focus:bg-white transition-all"
                  required
                />
              </div>
            </div>

            {/* Email Address */}
            <div className="space-y-1">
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
                  className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-navy-900 outline-none focus:ring-2 focus:ring-ocean-500 focus:bg-white transition-all"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Password
              </label>
              <div className="relative">
                <Lock className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full pl-11 pr-11 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-navy-900 outline-none focus:ring-2 focus:ring-ocean-500 focus:bg-white transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-navy-900 outline-none focus:ring-2 focus:ring-ocean-500 focus:bg-white transition-all"
                  required
                />
              </div>
            </div>

            {/* Terms & Conditions */}
            <div className="flex items-start pt-1">
              <input
                id="terms"
                type="checkbox"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-ocean-600 focus:ring-ocean-500 mt-0.5"
              />
              <label htmlFor="terms" className="ml-2 text-xs text-slate-600 font-medium leading-normal">
                I agree to the <span className="font-bold text-navy-900">Terms of Service</span> and <span className="font-bold text-navy-900">Privacy Policy</span>.
              </label>
            </div>

            {/* Primary Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-[52px] px-5 bg-ocean-600 text-white font-bold text-sm rounded-xl hover:bg-ocean-700 transition-colors shadow-md shadow-ocean-600/20 flex items-center justify-center gap-2.5 disabled:opacity-75 mt-2"
            >
              {loading ? (
                <span>Creating Account...</span>
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Switch to Login */}
          <div className="text-center text-xs text-slate-500 font-medium pt-3 border-t border-slate-100">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-ocean-600 hover:text-ocean-700 transition-colors">
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
