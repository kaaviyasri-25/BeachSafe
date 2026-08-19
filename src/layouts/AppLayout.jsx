import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Waves,
  MapPin,
  Map as MapIcon,
  Columns,
  Heart,
  Bell,
  ShieldAlert,
  Menu,
  X,
  Navigation,
  Compass,
  Info,
  User,
  LogOut,
  ChevronDown,
  Sparkles
} from 'lucide-react';
import { getFavorites } from '../services/favorites';
import { getCurrentUser, logout } from '../services/authService';
import NotificationDrawer from '../components/NotificationDrawer';

export default function AppLayout({ children }) {
  const [favoritesCount, setFavoritesCount] = useState(0);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef(null);

  const location = useLocation();
  const navigate = useNavigate();

  const user = getCurrentUser();

  // Hide Navbar & Footer on Auth Pages
  const isAuthPage = ['/login', '/register', '/forgot-password'].includes(location.pathname);

  useEffect(() => {
    const favs = getFavorites();
    setFavoritesCount(favs.length);
  }, [location.pathname]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setIsProfileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setIsProfileMenuOpen(false);
    navigate('/login');
  };

  const navLinks = [
    { to: '/', label: 'Home', icon: Compass },
    { to: '/map', label: 'Safety Map', icon: MapIcon },
    { to: '/compare', label: 'Compare', icon: Columns },
    { to: '/favorites', label: 'Saved', icon: Heart, badge: favoritesCount },
    { to: '/emergency', label: 'Emergency', icon: ShieldAlert },
  ];

  if (isAuthPage) {
    return <main className="min-h-screen bg-slate-50">{children}</main>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans pb-16 md:pb-0">
      {/* Sticky Main Navigation */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-ocean-600 text-white flex items-center justify-center shadow-md shadow-ocean-600/20 group-hover:scale-105 transition-transform">
              <Waves className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-black text-navy-900 tracking-tight flex items-center gap-1">
                Beach<span className="text-ocean-600">Safe</span>
              </span>
              <span className="text-[10px] text-slate-500 font-semibold block -mt-1 tracking-wider uppercase">
                Recreation Intelligence
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/70 p-1.5 rounded-2xl border border-slate-200/50">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                      isActive
                        ? 'bg-white text-ocean-600 shadow-xs'
                        : 'text-slate-600 hover:text-navy-900 hover:bg-white/50'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.label}</span>
                  {link.badge > 0 && (
                    <span className="ml-0.5 px-1.5 py-0.2 rounded-full bg-ocean-100 text-ocean-700 text-[10px] font-extrabold">
                      {link.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Utility Action Buttons */}
          <div className="flex items-center gap-3">
            {/* Notification Drawer Trigger */}
            <button
              onClick={() => setIsNotifOpen(true)}
              className="relative p-2.5 rounded-xl bg-white border border-slate-200/80 text-slate-700 hover:bg-slate-50 hover:text-navy-900 transition-colors shadow-2xs"
              title="Coastal Alerts"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-white" />
            </button>

            {/* Authenticated User Profile Dropdown */}
            {user ? (
              <div ref={profileMenuRef} className="relative">
                <button
                  onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                  className="flex items-center gap-2 p-1.5 pr-3 rounded-2xl bg-slate-100 hover:bg-slate-200/70 border border-slate-200/60 transition-colors"
                >
                  <div className="w-8 h-8 rounded-xl bg-ocean-600 text-white font-black text-xs flex items-center justify-center shadow-2xs">
                    {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <span className="text-xs font-bold text-navy-900 max-w-[100px] truncate hidden sm:inline-block">
                    {user.name || 'User'}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                </button>

                {/* Profile Dropdown Menu */}
                {isProfileMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-60 bg-white rounded-2xl border border-slate-100 shadow-xl overflow-hidden z-50 divide-y divide-slate-100 animate-in fade-in duration-150">
                    {/* User Info Header */}
                    <div className="p-4 bg-slate-50/70">
                      <p className="text-xs font-bold text-navy-900 truncate">
                        {user.name}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate mt-0.5 font-medium">
                        {user.email}
                      </p>
                      {user.isGuest && (
                        <span className="inline-block text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 mt-2">
                          Guest Explorer Mode
                        </span>
                      )}
                    </div>

                    {/* Quick Menu Links */}
                    <div className="p-2 space-y-1">
                      <Link
                        to="/favorites"
                        onClick={() => setIsProfileMenuOpen(false)}
                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 text-xs font-bold text-slate-700 transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <Heart className="w-4 h-4 text-rose-500" />
                          <span>My Saved Beaches</span>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold">
                          {favoritesCount}
                        </span>
                      </Link>
                    </div>

                    {/* Logout Option */}
                    <div className="p-2">
                      <button
                        onClick={handleLogout}
                        className="w-full text-left flex items-center gap-2 p-2.5 rounded-xl hover:bg-rose-50 text-rose-700 text-xs font-bold transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="px-4 py-2 rounded-xl bg-ocean-600 text-white font-bold text-xs hover:bg-ocean-700 transition-colors shadow-sm"
              >
                Sign In
              </Link>
            )}

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl bg-white border border-slate-200/80 text-slate-700 hover:bg-slate-50"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-b border-slate-200 bg-white p-4 space-y-2 animate-in slide-in-from-top duration-200">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 text-slate-700 font-bold text-sm"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-ocean-600" />
                    <span>{link.label}</span>
                  </div>
                  {link.badge > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-ocean-100 text-ocean-700 text-xs font-bold">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        )}
      </header>

      {/* Main Content Body */}
      <main className="flex-1">{children}</main>

      {/* Notifications Slide-over Drawer */}
      <NotificationDrawer
        isOpen={isNotifOpen}
        onClose={() => setIsNotifOpen(false)}
        notifications={[
          {
            id: 'notif-1',
            beachName: 'Marina Beach',
            severity: 'Warning',
            title: 'Strong Rip Current Alert',
            message: 'Persistent strong undercurrents detected near South Lighthouse breakwater.',
            issuedTime: '10m ago'
          }
        ]}
        onClearAll={() => setIsNotifOpen(false)}
      />

      {/* Mobile Thumb Bottom Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 py-2 px-3 flex items-center justify-around">
        {navLinks.slice(0, 5).map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.to;
          return (
            <Link
              key={link.to}
              to={link.to}
              className={`flex flex-col items-center gap-1 text-[11px] font-bold ${
                isActive ? 'text-ocean-600' : 'text-slate-500'
              }`}
            >
              <div className={`p-1.5 rounded-xl ${isActive ? 'bg-ocean-50' : ''}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span>{link.label}</span>
            </Link>
          );
        })}
      </div>

      {/* Footer */}
      <footer className="bg-navy-900 text-white mt-16 border-t border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* Brand column */}
            <div className="space-y-4 md:col-span-1">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-ocean-600 text-white flex items-center justify-center">
                  <Waves className="w-5 h-5" />
                </div>
                <span className="text-lg font-black text-white">
                  Beach<span className="text-sky-400">Safe</span>
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Know the beach. Know the risk. Enjoy safely. Commercial-grade coastal safety SaaS platform providing real-time wave, wind, tide, water quality, and activity suitability scoring.
              </p>
            </div>

            {/* Score Band Legend Guide */}
            <div className="space-y-3 md:col-span-1">
              <h4 className="text-xs font-bold uppercase tracking-wider text-sky-400">
                Safety Score Legend
              </h4>
              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="font-bold text-white">80 - 100: Safe</span>
                  <span className="text-slate-400 text-[11px]">(Optimal conditions)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-ocean-500" />
                  <span className="font-bold text-white">60 - 79: Moderate</span>
                  <span className="text-slate-400 text-[11px]">(Standard vigilance)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-amber-500" />
                  <span className="font-bold text-white">40 - 59: Risky</span>
                  <span className="text-slate-400 text-[11px]">(High wave/wind risk)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500" />
                  <span className="font-bold text-white">0 - 39: Unsafe</span>
                  <span className="text-slate-400 text-[11px]">(Hazardous conditions)</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-sky-400">
                Coastal Navigation
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                <li><Link to="/" className="hover:text-sky-400 transition-colors">Explore All Beaches</Link></li>
                <li><Link to="/map" className="hover:text-sky-400 transition-colors">Live Interactive Safety Map</Link></li>
                <li><Link to="/compare" className="hover:text-sky-400 transition-colors">Multi-Beach Comparison Tool</Link></li>
                <li><Link to="/favorites" className="hover:text-sky-400 transition-colors">My Saved Beaches</Link></li>
                <li><Link to="/emergency" className="hover:text-sky-400 transition-colors">Emergency Contacts Directory</Link></li>
              </ul>
            </div>

            {/* Mandatory Regulatory & Safety Disclaimer */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1">
                <Info className="w-4 h-4" />
                Safety Disclaimer
              </h4>
              <p className="text-[11px] text-slate-400 leading-relaxed bg-navy-800/80 p-3 rounded-xl border border-navy-700">
                Coastal marine conditions can change rapidly. Always follow posted beach warnings, lifeguard flags, and local coastal authority instructions.
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-navy-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} BeachSafe SaaS Technologies Inc. All rights reserved.</p>
            <p className="text-[11px]">Real-time coastal safety intelligence platform. Swappable API layer enabled.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
