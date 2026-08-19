/**
 * Mock Wind Vector & Atmospheric Motion Data
 */

export const mockWind = {
  'marina-beach': {
    speedKnots: 16,
    speedKmh: 29.6,
    gustKnots: 22,
    gustKmh: 40.7,
    direction: 'ENE',
    directionDeg: 67.5,
    type: 'Onshore Sea Breeze',
    status: 'Moderate Breeze',
    hourlyTrend: [
      { time: '00:00', speed: 8, gust: 12 },
      { time: '03:00', speed: 10, gust: 14 },
      { time: '06:00', speed: 11, gust: 15 },
      { time: '09:00', speed: 14, gust: 18 },
      { time: '12:00', speed: 16, gust: 22 },
      { time: '15:00', speed: 18, gust: 25 },
      { time: '18:00', speed: 14, gust: 19 },
      { time: '21:00', speed: 10, gust: 14 },
    ]
  },
  'elliots-beach': {
    speedKnots: 10,
    speedKmh: 18.5,
    gustKnots: 14,
    gustKmh: 25.9,
    direction: 'E',
    directionDeg: 90,
    type: 'Gentle Sea Breeze',
    status: 'Light to Moderate',
    hourlyTrend: [
      { time: '00:00', speed: 6, gust: 8 },
      { time: '03:00', speed: 7, gust: 9 },
      { time: '06:00', speed: 8, gust: 10 },
      { time: '09:00', speed: 9, gust: 12 },
      { time: '12:00', speed: 10, gust: 14 },
      { time: '15:00', speed: 11, gust: 15 },
      { time: '18:00', speed: 9, gust: 12 },
      { time: '21:00', speed: 7, gust: 9 },
    ]
  },
  'kovalam-beach': {
    speedKnots: 12,
    speedKmh: 22.2,
    gustKnots: 16,
    gustKmh: 29.6,
    direction: 'SE',
    directionDeg: 135,
    type: 'Side-Offshore Wind',
    status: 'Favorable for Surfing',
    hourlyTrend: [
      { time: '00:00', speed: 7, gust: 10 },
      { time: '03:00', speed: 8, gust: 11 },
      { time: '06:00', speed: 10, gust: 13 },
      { time: '09:00', speed: 11, gust: 15 },
      { time: '12:00', speed: 12, gust: 16 },
      { time: '15:00', speed: 13, gust: 17 },
      { time: '18:00', speed: 10, gust: 14 },
      { time: '21:00', speed: 8, gust: 11 },
    ]
  },
  'besant-nagar-south': {
    speedKnots: 9,
    speedKmh: 16.6,
    gustKnots: 12,
    gustKmh: 22.2,
    direction: 'E',
    directionDeg: 90,
    type: 'Gentle Shore Breeze',
    status: 'Calm Winds',
    hourlyTrend: [
      { time: '00:00', speed: 5, gust: 7 },
      { time: '03:00', speed: 6, gust: 8 },
      { time: '06:00', speed: 7, gust: 9 },
      { time: '09:00', speed: 8, gust: 11 },
      { time: '12:00', speed: 9, gust: 12 },
      { time: '15:00', speed: 10, gust: 13 },
      { time: '18:00', speed: 8, gust: 10 },
      { time: '21:00', speed: 6, gust: 8 },
    ]
  },
  'mahabalipuram-beach': {
    speedKnots: 19,
    speedKmh: 35.1,
    gustKnots: 27,
    gustKmh: 50.0,
    direction: 'NE',
    directionDeg: 45,
    type: 'Strong Onshore Wind',
    status: 'Fresh Breeze (Watch Water Craft)',
    hourlyTrend: [
      { time: '00:00', speed: 11, gust: 16 },
      { time: '03:00', speed: 13, gust: 18 },
      { time: '06:00', speed: 15, gust: 21 },
      { time: '09:00', speed: 17, gust: 24 },
      { time: '12:00', speed: 19, gust: 27 },
      { time: '15:00', speed: 20, gust: 29 },
      { time: '18:00', speed: 16, gust: 22 },
      { time: '21:00', speed: 13, gust: 18 },
    ]
  },
  'silver-beach': {
    speedKnots: 7,
    speedKmh: 12.9,
    gustKnots: 10,
    gustKmh: 18.5,
    direction: 'ESE',
    directionDeg: 112.5,
    type: 'Light Bay Breeze',
    status: 'Light Breeze',
    hourlyTrend: [
      { time: '00:00', speed: 4, gust: 6 },
      { time: '03:00', speed: 5, gust: 7 },
      { time: '06:00', speed: 6, gust: 8 },
      { time: '09:00', speed: 7, gust: 9 },
      { time: '12:00', speed: 7, gust: 10 },
      { time: '15:00', speed: 8, gust: 11 },
      { time: '18:00', speed: 6, gust: 8 },
      { time: '21:00', speed: 5, gust: 7 },
    ]
  }
};
