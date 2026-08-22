/**
 * Abstraction Layer Service for Beach Data & Ocean Conditions
 * Prepares data for easy replacement with live APIs (e.g. NOAA, Copernicus, OpenWeather).
 */

import { mockBeaches } from '../data/mockBeaches';
import { mockWeather } from '../data/mockWeather';
import { mockWaves } from '../data/mockWaves';
import { mockWind } from '../data/mockWind';
import { mockTide } from '../data/mockTide';
import { mockWaterQuality } from '../data/mockWaterQuality';
import { mockAlerts } from '../data/mockAlerts';
import { mockFacilities } from '../data/mockFacilities';
import { calculateSafetyScore, calculateActivitySuitability } from './scoring';
import { generateSmartInsight } from './recommendations';

// Simulated latency helper
const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getAllBeaches() {
  await delay(150);
  return mockBeaches.map(beach => {
    const weather = mockWeather[beach.id];
    const waves = mockWaves[beach.id];
    const wind = mockWind[beach.id];
    const tide = mockTide[beach.id];
    const waterQuality = mockWaterQuality[beach.id];
    const alerts = mockAlerts[beach.id] || [];

    const scoring = calculateSafetyScore({ weather, waves, wind, tide, waterQuality, alerts });

    return {
      ...beach,
      score: scoring.score,
      band: scoring.band,
      weatherSummary: weather ? `${weather.temperatureC}°C, ${weather.condition}` : 'N/A',
      waveSummary: waves ? `${waves.waveHeightM}m waves (${waves.ripCurrentRisk} Rip Risk)` : 'N/A',
      windSummary: wind ? `${wind.speedKnots} kts ${wind.direction}` : 'N/A',
      activeAlertsCount: alerts.filter(a => a.active).length
    };
  });
}

export async function getBeachById(id) {
  await delay(250);
  const beach = mockBeaches.find(b => b.id === id);
  if (!beach) {
    throw new Error(`Beach with ID '${id}' not found.`);
  }

  const weather = mockWeather[id] || null;
  const waves = mockWaves[id] || null;
  const wind = mockWind[id] || null;
  const tide = mockTide[id] || null;
  const waterQuality = mockWaterQuality[id] || null;
  const alerts = mockAlerts[id] || [];
  const facilities = mockFacilities[id] || null;

  const scoring = calculateSafetyScore({ weather, waves, wind, tide, waterQuality, alerts });
  const activities = calculateActivitySuitability({
    waves, wind, weather,tide, waterQuality, alerts, overallScore: scoring.score
  });
  const smartInsight = generateSmartInsight({
    beach, weather, waves, wind, tide, waterQuality, alerts, overallScore: scoring.score
  });

  return {
    ...beach,
    weather,
    waves,
    wind,
    tide,
    waterQuality,
    alerts,
    facilities,
    score: scoring.score,
    band: scoring.band,
    scoreBreakdown: scoring.breakdown,
    activities,
    smartInsight,
    lastUpdated: weather?.lastUpdated || 'Just now'
  };
}

export async function searchBeaches(query) {
  const all = await getAllBeaches();
  if (!query || !query.trim()) return all;
  const q = query.toLowerCase().trim();
  return all.filter(b =>
    b.name.toLowerCase().includes(q) ||
    b.location.toLowerCase().includes(q) ||
    b.region.toLowerCase().includes(q)
  );
}

export async function getEmergencyContacts() {
  await delay(100);
  return {
    disclaimer: "Emergency information may vary by location. Always follow official local emergency guidance.",
    services: [
      { 
        id: '1', 
        name: 'National Emergency Dispatch Line', 
        phone: '112', 
        phoneVerified: true, 
        type: 'Emergency Hotline', 
        available: '24/7' 
      },
      { 
        id: '2', 
        name: 'Indian Coast Guard Emergency Helpline', 
        phone: '1554', 
        phoneVerified: true, 
        type: 'Coast Guard', 
        available: '24/7' 
      },
      { 
        id: '3', 
        name: 'Medical Emergency Services / Ambulance', 
        phone: '108', 
        phoneVerified: true, 
        type: 'Medical Response', 
        available: '24/7' 
      },
      { 
        id: '4', 
        name: 'Coastal Security Police HQ Desk', 
        phone: null, 
        phoneVerified: false, 
        type: 'Police Patrol', 
        available: '24/7' 
      },
      { 
        id: '5', 
        name: 'Marine Life Guard Station (Beach Patrol)', 
        phone: null, 
        phoneVerified: false, 
        type: 'Lifeguard Duty', 
        available: '06:00 AM - 07:00 PM' 
      }
    ]
  };
}
