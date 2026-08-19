/**
 * Rule-Based Smart Safety Recommendation Engine for BeachSafe
 * Synthesizes multi-factor conditions into structured human-readable insights.
 */

export function generateSmartInsight({ beach, weather, waves, wind, tide, waterQuality, alerts = [], overallScore }) {
  const insights = [];
  const suffix = "Recommendation based on current available conditions.";

  // 1. Rip Current & Wave Swell Check
  if (waves?.ripCurrentRisk === 'High' || waves?.ripCurrentRisk === 'Extreme') {
    insights.push(`Strong rip currents detected near the shoreline. Non-swimmers and children should stay within shallow knee-deep water near active lifeguard towers.`);
  } else if (waves?.waveHeightM <= 1.0) {
    insights.push(`Wave heights are calm (${waves.waveHeightM}m), offering pleasant swimming conditions for families.`);
  }

  // 2. Wind & Heat Check
  if (wind?.speedKnots > 18) {
    insights.push(`Offshore winds are blowing at ${wind.speedKnots} knots (${wind.type}). Inflatable toys and light watercraft may drift rapidly out to sea.`);
  }
  if (weather?.uvIndex >= 8) {
    insights.push(`UV Index is peak (${weather.uvIndex}). High solar exposure between 11:00 AM and 03:00 PM — apply broad-spectrum sunscreen.`);
  }

  // 3. Water Quality Check
  if (waterQuality?.rating === 'Fair' || waterQuality?.rating === 'Poor') {
    insights.push(`Water quality shows elevated bacterial counts due to recent urban runoff. Avoid splashing or ingesting seawater.`);
  }

  // 4. Best Time Window
  if (tide?.nextHighTide) {
    insights.push(`Optimal walking & shore activity window is during early morning or leading up to high tide at ${tide.nextHighTide.split(' ')[0]}.`);
  }

  // Combine into clean cohesive insight paragraph
  let text = "";
  if (insights.length > 0) {
    text = insights.slice(0, 3).join(" ");
  } else {
    text = `Overall safety score is ${overallScore}/100. Ocean and atmospheric conditions are stable. Maintain standard beach safety precautions.`;
  }

  return `${text} ${suffix}`;
}
