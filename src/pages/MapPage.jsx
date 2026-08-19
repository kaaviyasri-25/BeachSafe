import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, LayersControl } from 'react-leaflet';
import L from 'leaflet';
import { MapPin, ShieldCheck, Waves, Wind, ArrowRight, Filter, Layers, Navigation } from 'lucide-react';
import { getAllBeaches } from '../services/beachService';
import SkeletonLoader from '../components/SkeletonLoader';

// Custom colored Leaflet SVG Marker generator function
function createCustomMarkerIcon(scoreBandColor, label) {
  const svgHtml = `
    <div style="position: relative; width: 36px; height: 36px; display: flex; items-center; justify-content: center;">
      <div style="
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background-color: ${scoreBandColor};
        border: 3px solid white;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: 800;
        font-size: 11px;
        font-family: sans-serif;
      ">
        ${label}
      </div>
      <div style="
        position: absolute;
        bottom: -4px;
        left: 50%;
        transform: translateX(-50%);
        width: 0;
        height: 0;
        border-left: 5px solid transparent;
        border-right: 5px solid transparent;
        border-top: 6px solid ${scoreBandColor};
      "></div>
    </div>
  `;
  return L.divIcon({
    html: svgHtml,
    className: 'custom-leaflet-marker',
    iconSize: [36, 40],
    iconAnchor: [18, 40],
    popupAnchor: [0, -36]
  });
}

export default function MapPage() {
  const [beaches, setBeaches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterBand, setFilterBand] = useState('all'); // all, safe, moderate, risky

  useEffect(() => {
    async function loadData() {
      try {
        const data = await getAllBeaches();
        setBeaches(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const filteredBeaches = beaches.filter(b => {
    if (filterBand === 'safe') return b.score >= 80;
    if (filterBand === 'moderate') return b.score >= 60 && b.score < 80;
    if (filterBand === 'risky') return b.score < 60;
    return true;
  });

  // Center coordinate around Chennai / Coromandel Coast
  const centerLat = 12.95;
  const centerLng = 80.25;

  return (
    <div className="h-[calc(100vh-4.5rem)] flex flex-col md:flex-row relative overflow-hidden bg-slate-100">
      {/* Map Control Sidebar */}
      <div className="w-full md:w-80 bg-white border-b md:border-b-0 md:border-r border-slate-200 p-5 flex flex-col justify-between shrink-0 z-20 shadow-md">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-ocean-600 uppercase tracking-wider">
            <Navigation className="w-4 h-4 text-ocean-600" />
            <span>Interactive Marine Map</span>
          </div>

          <h2 className="text-xl font-black text-navy-900">
            Coastal Safety Map
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Live geographic distribution of coastal safety scores, lifeguard towers, and marine hazard zones.
          </p>

          {/* Filter Pills */}
          <div className="space-y-2 pt-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Filter by Safety Level
            </span>
            <div className="flex flex-col gap-1.5">
              <button
                onClick={() => setFilterBand('all')}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-between ${
                  filterBand === 'all' ? 'bg-navy-900 text-white' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>All Active Beaches</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/20">{beaches.length}</span>
              </button>

              <button
                onClick={() => setFilterBand('safe')}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-between ${
                  filterBand === 'safe' ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                }`}
              >
                <span>Safe (80 - 100)</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-700 text-white">
                  {beaches.filter(b => b.score >= 80).length}
                </span>
              </button>

              <button
                onClick={() => setFilterBand('moderate')}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-between ${
                  filterBand === 'moderate' ? 'bg-ocean-600 text-white' : 'bg-sky-50 text-sky-800 hover:bg-sky-100'
                }`}
              >
                <span>Moderate (60 - 79)</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-ocean-700 text-white">
                  {beaches.filter(b => b.score >= 60 && b.score < 80).length}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="pt-4 border-t border-slate-100 text-xs space-y-2">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Marker Legend</span>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-500 border border-white shadow-2xs" />
            <span className="text-slate-700 font-semibold">Green: Safe Beach Zone</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-ocean-600 border border-white shadow-2xs" />
            <span className="text-slate-700 font-semibold">Blue: Moderate Beach Zone</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-amber-500 border border-white shadow-2xs" />
            <span className="text-slate-700 font-semibold">Amber: Caution Zone</span>
          </div>
        </div>
      </div>

      {/* Main Map Container */}
      <div className="flex-1 h-full w-full relative">
        {loading ? (
          <SkeletonLoader type="dashboard" />
        ) : (
          <MapContainer
            center={[centerLat, centerLng]}
            zoom={10}
            scrollWheelZoom={true}
            style={{ width: '100%', height: '100%' }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {filteredBeaches.map((beach) => {
              const markerIcon = createCustomMarkerIcon(beach.band.color, beach.score);

              return (
                <Marker
                  key={beach.id}
                  position={[beach.coordinates.lat, beach.coordinates.lng]}
                  icon={markerIcon}
                >
                  <Popup>
                    <div className="p-1 space-y-2 max-w-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${beach.band.badgeClass}`}>
                          {beach.score}/100 • {beach.band.label}
                        </span>
                        <span className="text-[10px] text-slate-400 font-semibold">
                          {beach.lifeguardStations} Towers Active
                        </span>
                      </div>

                      <h3 className="text-sm font-bold text-navy-900 leading-tight">
                        {beach.name}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {beach.location}
                      </p>

                      <div className="grid grid-cols-2 gap-1 text-[11px] bg-slate-50 p-2 rounded-lg border border-slate-100">
                        <div>
                          <span className="text-slate-400 block text-[9px] uppercase font-bold">Waves</span>
                          <span className="font-bold text-slate-800">{beach.waveSummary}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[9px] uppercase font-bold">Wind</span>
                          <span className="font-bold text-slate-800">{beach.windSummary}</span>
                        </div>
                      </div>

                      <Link
                        to={`/beach/${beach.id}`}
                        className="w-full mt-2 py-1.5 px-3 rounded-lg bg-ocean-600 text-white font-bold text-xs flex items-center justify-center gap-1 hover:bg-ocean-700 transition-colors shadow-2xs"
                      >
                        <span>View Dashboard</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </Popup>
                </Marker>
              );
            })}
          </MapContainer>
        )}
      </div>
    </div>
  );
}
