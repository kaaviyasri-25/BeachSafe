/**
 * Pure Transparent Scoring Service for BeachSafe
 * Calculates overall Safety Score (0-100) using weighted metrics:
 *  - Weather: 20%
 *  - Waves: 25%
 *  - Wind: 15%
 *  - Tide: 15%
 *  - Water Quality: 15%
 *  - Alerts: 10%
 *
 * Bands:
 *  - 80–100: Safe (Green)
 *  - 60–79: Moderate (Ocean Blue)
 *  - 40–59: Risky (Amber)
 *  - 0–39: Unsafe (Red)
 */

export function calculateSafetyScore({ weather, waves, wind, tide, waterQuality, alerts = [] }) {
  // 1. Weather Score (20 pts)
  let weatherScore = 100;
  if (weather) {
    if (weather.temperatureC > 38 || weather.temperatureC < 15) weatherScore -= 20;
    if (weather.uvIndex >= 8) weatherScore -= 15;
    if (weather.precipitationChance > 50) weatherScore -= 30;
    if (weather.condition.toLowerCase().includes('storm') || weather.condition.toLowerCase().includes('rain')) weatherScore -= 40;
  }
  weatherScore = Math.max(0, Math.min(100, weatherScore));

  // 2. Waves Score (25 pts)
  let waveScore = 100;
  if (waves) {
    if (waves.waveHeightM > 2.5) waveScore = 10;
    else if (waves.waveHeightM > 1.8) waveScore = 40;
    else if (waves.waveHeightM > 1.2) waveScore = 70;
    else waveScore = 95;

    if (waves.ripCurrentRisk === 'High') waveScore -= 25;
    if (waves.ripCurrentRisk === 'Extreme') waveScore -= 50;
  }
  waveScore = Math.max(0, Math.min(100, waveScore));

  // 3. Wind Score (15 pts)
  let windScore = 100;
  if (wind) {
    if (wind.speedKnots > 25) windScore = 15;
    else if (wind.speedKnots > 18) windScore = 50;
    else if (wind.speedKnots > 12) windScore = 80;
    else windScore = 98;

    if (wind.gustKnots > 25) windScore -= 15;
  }
  windScore = Math.max(0, Math.min(100, windScore));

  // 4. Tide Score (15 pts)
  let tideScore = 90;
  if (tide) {
    if (tide.state === 'High Tide Nearing' || tide.state === 'High') tideScore = 75;
    if (tide.tideRangeM > 1.2) tideScore -= 10;
  }

  // 5. Water Quality Score (15 pts)
  let waterQualityScore = 90;
  if (waterQuality) {
    if (waterQuality.rating === 'Excellent') waterQualityScore = 100;
    else if (waterQuality.rating === 'Good') waterQualityScore = 85;
    else if (waterQuality.rating === 'Fair') waterQualityScore = 60;
    else if (waterQuality.rating === 'Poor') waterQualityScore = 20;
  }

  // 6. Alerts Score (10 pts)
  let alertsScore = 100;
  if (alerts && alerts.length > 0) {
    const hasCritical = alerts.some(a => a.severity === 'Critical');
    const hasWarning = alerts.some(a => a.severity === 'Warning');
    const hasCaution = alerts.some(a => a.severity === 'Caution');

    if (hasCritical) alertsScore = 0;
    else if (hasWarning) alertsScore = 30;
    else if (hasCaution) alertsScore = 60;
  }

  // Weighted sum
  const totalScore = Math.round(
    (weatherScore * 0.20) +
    (waveScore * 0.25) +
    (windScore * 0.15) +
    (tideScore * 0.15) +
    (waterQualityScore * 0.15) +
    (alertsScore * 0.10)
  );

  const band = getScoreBand(totalScore);

  return {
    score: totalScore,
    band,
    breakdown: {
      weather: Math.round(weatherScore),
      waves: Math.round(waveScore),
      wind: Math.round(windScore),
      tide: Math.round(tideScore),
      waterQuality: Math.round(waterQualityScore),
      alerts: Math.round(alertsScore),
    }
  };
}

export function getScoreBand(score) {
  if (score >= 80) {
    return {
      label: 'Safe',
      description: 'Optimal conditions for coastal recreation',
      color: '#16a34a',
      bgClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      ringColor: '#16a34a',
      iconName: 'ShieldCheck',
    };
  } else if (score >= 60) {
    return {
      label: 'Moderate',
      description: 'Good overall condition, exercise standard coastal awareness',
      color: '#0066cc',
      bgClass: 'bg-sky-50 text-sky-800 border-sky-200',
      badgeClass: 'bg-sky-100 text-sky-800 border-sky-300',
      ringColor: '#0066cc',
      iconName: 'Info',
    };
  } else if (score >= 40) {
    return {
      label: 'Risky',
      description: 'Challenging wave, wind, or rip conditions present',
      color: '#d97706',
      bgClass: 'bg-amber-50 text-amber-800 border-amber-200',
      badgeClass: 'bg-amber-100 text-amber-800 border-amber-300',
      ringColor: '#d97706',
      iconName: 'AlertTriangle',
    };
  } else {
    return {
      label: 'Unsafe',
      description: 'Hazardous conditions. Stay out of deep water',
      color: '#dc2626',
      bgClass: 'bg-rose-50 text-rose-800 border-rose-200',
      badgeClass: 'bg-rose-100 text-rose-800 border-rose-300',
      ringColor: '#dc2626',
      iconName: 'ShieldAlert',
    };
  }
}

export function calculateActivitySuitability({
  waves,
  wind,
  weather,
  tide,
  waterQuality,
  alerts,
  overallScore
}) {
  const activities = [
    {
      id: 'swimming',
      name: 'Swimming',
      icon: 'Waves',
      evaluate: () => {
        if (waves?.ripCurrentRisk === 'High' || waves?.waveHeightM > 1.8) {
          return { score: 35, status: 'Hazardous', bg: 'bg-rose-50 text-rose-700', reason: 'High rip current & wave swell risk' };
        }
        if (waterQuality?.rating === 'Fair') {
          return { score: 60, status: 'Caution Advised', bg: 'bg-amber-50 text-amber-700', reason: 'Moderate water bacteria count' };
        }
        if (waves?.waveHeightM < 1.0 && waterQuality?.rating !== 'Poor') {
          return { score: 92, status: 'Highly Suitable', bg: 'bg-emerald-50 text-emerald-700', reason: 'Calm gentle waters & good quality' };
        }
        return { score: 75, status: 'Suitable with Caution', bg: 'bg-sky-50 text-sky-700', reason: 'Standard shore waves; stay near lifeguards' };
      }
    },
    {
      id: 'surfing',
      name: 'Surfing',
      icon: 'Zap',
      evaluate: () => {
        if (waves?.waveHeightM >= 1.2 && waves?.waveHeightM <= 2.2 && wind?.speedKnots <= 16) {
          return { score: 95, status: 'Highly Suitable', bg: 'bg-emerald-50 text-emerald-700', reason: 'Excellent clean swell & favorable winds' };
        }
        if (waves?.waveHeightM < 0.7) {
          return { score: 40, status: 'Too Flat', bg: 'bg-slate-100 text-slate-700', reason: 'Wave height under 0.7m' };
        }
        if (waves?.waveHeightM > 2.3) {
          return { score: 55, status: 'Experienced Only', bg: 'bg-amber-50 text-amber-700', reason: 'Heavy wave breaks over 2.3m' };
        }
        return { score: 78, status: 'Suitable', bg: 'bg-sky-50 text-sky-700', reason: 'Moderate swell sets suitable for practice' };
      }
    },
    {
      id: 'walking',
      name: 'Walking & Jogging',
      icon: 'Footprints',
      evaluate: () => {
        if (weather?.temperatureC > 36) {
          return { score: 65, status: 'Hot', bg: 'bg-amber-50 text-amber-700', reason: 'High ambient temperature; stay hydrated' };
        }
        if (tide?.state === 'Low' || tide?.state === 'Rising') {
          return { score: 98, status: 'Highly Suitable', bg: 'bg-emerald-50 text-emerald-700', reason: 'Firm wet sand & sea breeze' };
        }
        return { score: 90, status: 'Highly Suitable', bg: 'bg-emerald-50 text-emerald-700', reason: 'Wide promenade path accessible' };
      }
    },
    {
      id: 'family',
      name: 'Family Recreation',
      icon: 'Users',
      evaluate: () => {
        if (overallScore < 50) {
          return { score: 45, status: 'Not Recommended', bg: 'bg-rose-50 text-rose-700', reason: 'Challenging coastal conditions' };
        }
        if (weather?.uvIndex >= 8) {
          return { score: 70, status: 'Use Sun Protection', bg: 'bg-amber-50 text-amber-700', reason: 'Very high UV index during midday' };
        }
        return { score: 94, status: 'Highly Suitable', bg: 'bg-emerald-50 text-emerald-700', reason: 'Safe shore zone, lifeguard coverage' };
      }
    },
    {
      id: 'boating',
      name: 'Boating & Kayaking',
      icon: 'Compass',
      evaluate: () => {
        if (wind?.speedKnots > 18 || waves?.waveHeightM > 1.8) {
          return { score: 30, status: 'Hazardous', bg: 'bg-rose-50 text-rose-700', reason: 'Choppy water & strong gusty wind' };
        }
        if (wind?.speedKnots <= 10 && waves?.waveHeightM <= 1.0) {
          return { score: 95, status: 'Highly Suitable', bg: 'bg-emerald-50 text-emerald-700', reason: 'Smooth water surface & mild wind' };
        }
        return { score: 70, status: 'Suitable with Caution', bg: 'bg-sky-50 text-sky-700', reason: 'Moderate breeze; wear life jackets' };
      }
    },
    {
      id: 'fishing',
      name: 'Fishing',
      icon: 'Fish',
      evaluate: () => {
        if (tide?.state === 'Rising' || tide?.state === 'High') {
          return { score: 88, status: 'Highly Suitable', bg: 'bg-emerald-50 text-emerald-700', reason: 'High tide movement attracts active fish' };
        }
        return { score: 72, status: 'Moderate', bg: 'bg-sky-50 text-sky-700', reason: 'Fair tidal movement' };
      }
    },
    {
      id: 'photography',
      name: 'Photography',
      icon: 'Camera',
      evaluate: () => {
        if (weather?.condition.includes('Sunny') || weather?.condition.includes('Cloud')) {
          return { score: 96, status: 'Excellent Lighting', bg: 'bg-emerald-50 text-emerald-700', reason: 'Great atmospheric clarity & shore scenery' };
        }
        return { score: 85, status: 'Good', bg: 'bg-sky-50 text-sky-700', reason: 'Dynamic ocean visuals' };
      }
    }
  ];

  return activities.map(act => {
    const result = act.evaluate();
    return {
      id: act.id,
      name: act.name,
      icon: act.icon,
      score: result.score,
      status: result.status,
      bgClass: result.bg,
      reason: result.reason
    };
  });
}
