import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Waves, Eye, EyeOff, Lock, Mail, ArrowRight, Sparkles, AlertCircle, ShieldCheck, Activity, Radio } from 'lucide-react';
import { login, loginAsGuest } from '../services/authService';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const validate = () => {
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
      setError('Please enter your password.');
      return false;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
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
      const result = login(email, password);
      setLoading(false);

      if (result.success) {
        navigate(from, { replace: true });
      } else {
        setError(result.message || 'Login failed. Please check your credentials.');
      }
    }, 400);
  };

  const handleGuestLogin = () => {
    loginAsGuest();
    navigate(from, { replace: true });
  };

  return (
    <div className="h-screen w-full bg-slate-50 flex flex-col md:flex-row overflow-hidden font-sans">
      {/* LEFT SIDE — Full-Bleed Realistic Beach Photography Hero */}
      <div 
        className="md:w-1/2 h-64 md:h-full relative flex flex-col justify-between p-6 sm:p-10 lg:p-14 text-white shrink-0 bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url('/images/beach-hero.jpg')` }}
      >
        {/* Dark Navy Professional CSS Gradient Overlay for Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-900/75 to-navy-900/85 pointer-events-none" />

        {/* Top: Branding Header */}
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

        {/* Center: Refined Typography Headline & Supporting Text */}
        <div className="relative z-10 max-w-lg space-y-4 my-auto hidden md:block">
          <h1 className="text-3xl lg:text-4xl xl:text-5xl font-normal text-white leading-tight tracking-tight">
            Know the beach. <br />
            Know the risk. <br />
            <strong className="font-extrabold bg-gradient-to-r from-sky-300 via-teal-200 to-emerald-300 bg-clip-text text-transparent">
              Enjoy safely.
            </strong>
          </h1>

          <p className="text-xs lg:text-sm text-slate-200 font-medium leading-relaxed max-w-md">
            Check coastal conditions, safety alerts, and recreation suitability before heading to the shore.
          </p>
        </div>

        {/* Bottom: 3 Subtle Glass Information Indicators */}
        <div className="relative z-10 hidden md:grid grid-cols-3 gap-3 pt-4 border-t border-white/15">
          <div className="bg-white/10 backdrop-blur-md border border-white/15 p-3 rounded-2xl">
            <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Safety Score</span>
            </div>
            <span className="text-[11px] text-slate-200 font-medium block">
              0–100 Weighted Band
            </span>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/15 p-3 rounded-2xl">
            <div className="flex items-center gap-1.5 text-sky-300 text-xs font-bold mb-1">
              <Activity className="w-4 h-4" />
              <span>7 Activity Models</span>
            </div>
            <span className="text-[11px] text-slate-200 font-medium block">
              Swim, Surf & Sports
            </span>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/15 p-3 rounded-2xl">
            <div className="flex items-center gap-1.5 text-teal-300 text-xs font-bold mb-1">
              <Radio className="w-4 h-4" />
              <span>Real-Time</span>
            </div>
            <span className="text-[11px] text-slate-200 font-medium block">
              Waves, Wind & Tide
            </span>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE — Professional Viewport-Fitted Login Form */}
      <div className="md:w-1/2 h-full bg-white p-6 sm:p-12 lg:p-16 flex flex-col justify-center overflow-y-auto">
        <div className="max-w-[440px] w-full mx-auto space-y-7">
          {/* Header */}
          <div>
            <h2 className="text-3xl font-black text-navy-900 tracking-tight">
              Welcome back
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-500 font-medium">
              Sign in to continue to BeachSafe
            </p>
          </div>

          {/* Validation Error Alert */}
          {error && (
            <div className="bg-rose-50 border border-rose-200 text-rose-800 p-4 rounded-2xl text-xs font-semibold flex items-start gap-3 shadow-2xs animate-in fade-in duration-150">
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Authentication Error</p>
                <p className="mt-0.5">{error}</p>
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {/* Email Input */}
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

            {/* Password Input */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs font-bold text-ocean-600 hover:text-ocean-700 transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-11 pr-11 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-navy-900 outline-none focus:ring-2 focus:ring-ocean-500 focus:bg-white transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600 transition-colors"
                  title={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Remember Me Checkbox */}
            <div className="flex items-center pt-1">
              <input
                id="remember-me"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-ocean-600 focus:ring-ocean-500"
              />
              <label htmlFor="remember-me" className="ml-2 text-xs font-medium text-slate-600">
                Remember me on this browser
              </label>
            </div>

            {/* Primary Sign In Button (52px height) */}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-[52px] px-5 bg-ocean-600 text-white font-bold text-sm rounded-xl hover:bg-ocean-700 active:bg-ocean-800 transition-all shadow-md shadow-ocean-600/20 flex items-center justify-center gap-2.5 disabled:opacity-75"
            >
              {loading ? (
                <span>Signing In...</span>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative flex items-center justify-center my-4">
            <div className="border-t border-slate-200 w-full" />
            <span className="bg-white px-3 text-[10px] font-extrabold text-slate-400 uppercase tracking-widest absolute">
              OR
            </span>
          </div>

          {/* Social Login Button (Secondary Google Visual Placeholder) */}
          <button
            type="button"
            onClick={handleSubmit}
            className="w-full h-11 px-4 bg-white border border-slate-200 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-50 transition-colors flex items-center justify-center gap-2.5 shadow-2xs"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/>
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.15C3.26 21.3 7.31 24 12 24z"/>
              <path fill="#FBBC05" d="M5.28 14.24c-.25-.72-.38-1.49-.38-2.24s.13-1.52.38-2.24V6.61H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.39l3.99-3.15z"/>
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.61l3.99 3.15c.95-2.85 3.6-4.96 6.72-4.96z"/>
            </svg>
            <span>Sign in with Google</span>
          </button>

          {/* Guest Access Option */}
          <div className="text-center space-y-1 pt-1">
            <button
              type="button"
              onClick={handleGuestLogin}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-800 transition-colors inline-flex items-center gap-1"
            >
              <span>Continue as Guest Explorer</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <p className="text-[11px] text-slate-400 font-medium">
              Explore BeachSafe without creating an account.
            </p>
          </div>

          {/* Switch to Register */}
          <div className="text-center text-xs text-slate-500 font-medium pt-3 border-t border-slate-100">
            Don't have an account?{' '}
            <Link to="/register" className="font-bold text-ocean-600 hover:text-ocean-700 transition-colors">
              Create account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
