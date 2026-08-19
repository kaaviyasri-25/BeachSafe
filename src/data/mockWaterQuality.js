/**
 * Mock Coastal Water Quality & Microbiological Sampling Data
 */

export const mockWaterQuality = {
  'marina-beach': {
    rating: 'Fair', // Excellent, Good, Fair, Poor
    statusLabel: 'Fair Water Quality',
    enterococciCfu: 78, // Safe standard < 35 CFU/100mL for excellent
    phLevel: 8.1,
    turbidityNtu: 4.5,
    clarityMeters: 1.2,
    salinityPpt: 34.5,
    waterTempC: 28.0,
    advisory: 'Moderate runoff after urban rainfall. Swallowing water not recommended.',
    lastTested: 'Yesterday, 08:00 AM'
  },
  'elliots-beach': {
    rating: 'Good',
    statusLabel: 'Good (Clean Swimmable Water)',
    enterococciCfu: 22,
    phLevel: 8.2,
    turbidityNtu: 2.1,
    clarityMeters: 2.5,
    salinityPpt: 35.0,
    waterTempC: 28.5,
    advisory: 'Water quality meets primary contact recreation standards.',
    lastTested: 'Today, 06:30 AM'
  },
  'kovalam-beach': {
    rating: 'Excellent',
    statusLabel: 'Excellent (Pristine Blue Flag Waters)',
    enterococciCfu: 12,
    phLevel: 8.3,
    turbidityNtu: 1.2,
    clarityMeters: 3.8,
    salinityPpt: 35.2,
    waterTempC: 29.0,
    advisory: 'Crystal clear water; optimal condition for aquatic activities.',
    lastTested: 'Today, 07:00 AM'
  },
  'besant-nagar-south': {
    rating: 'Good',
    statusLabel: 'Good (Low Bacteria Level)',
    enterococciCfu: 28,
    phLevel: 8.2,
    turbidityNtu: 2.4,
    clarityMeters: 2.2,
    salinityPpt: 34.8,
    waterTempC: 28.2,
    advisory: 'Suitable for wading and watersports.',
    lastTested: 'Today, 06:30 AM'
  },
  'mahabalipuram-beach': {
    rating: 'Good',
    statusLabel: 'Good (Open Sea Dilution)',
    enterococciCfu: 35,
    phLevel: 8.1,
    turbidityNtu: 3.8,
    clarityMeters: 1.8,
    salinityPpt: 35.1,
    waterTempC: 28.2,
    advisory: 'Good water quality, high sand suspension near breaking waves.',
    lastTested: 'Yesterday, 10:00 AM'
  },
  'silver-beach': {
    rating: 'Excellent',
    statusLabel: 'Excellent (Estuary Estuarine Freshness)',
    enterococciCfu: 15,
    phLevel: 8.2,
    turbidityNtu: 1.5,
    clarityMeters: 3.2,
    salinityPpt: 33.9,
    waterTempC: 29.2,
    advisory: 'Safe and clear water condition.',
    lastTested: 'Today, 07:15 AM'
  }
};
