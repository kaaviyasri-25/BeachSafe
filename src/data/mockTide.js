/**
 * Mock Tidal Data & Water Level Predictions
 */

export const mockTide = {
  'marina-beach': {
    currentLevelM: 1.15,
    state: 'Rising', // Rising, Falling, High, Low
    nextHighTide: '03:45 PM (1.42m)',
    nextLowTide: '09:20 PM (0.35m)',
    tideRangeM: 1.07,
    tideType: 'Semi-diurnal',
    timeline: [
      { time: '06:00', level: 0.40, state: 'Low' },
      { time: '09:00', level: 0.85, state: 'Rising' },
      { time: '12:00', level: 1.20, state: 'Rising' },
      { time: '15:00', level: 1.42, state: 'High' },
      { time: '18:00', level: 0.95, state: 'Falling' },
      { time: '21:00', level: 0.35, state: 'Low' },
      { time: '00:00', level: 0.70, state: 'Rising' },
    ]
  },
  'elliots-beach': {
    currentLevelM: 1.10,
    state: 'Rising',
    nextHighTide: '03:50 PM (1.38m)',
    nextLowTide: '09:25 PM (0.32m)',
    tideRangeM: 1.06,
    tideType: 'Semi-diurnal',
    timeline: [
      { time: '06:00', level: 0.38, state: 'Low' },
      { time: '09:00', level: 0.80, state: 'Rising' },
      { time: '12:00', level: 1.15, state: 'Rising' },
      { time: '15:00', level: 1.38, state: 'High' },
      { time: '18:00', level: 0.90, state: 'Falling' },
      { time: '21:00', level: 0.32, state: 'Low' },
      { time: '00:00', level: 0.65, state: 'Rising' },
    ]
  },
  'kovalam-beach': {
    currentLevelM: 1.05,
    state: 'Rising',
    nextHighTide: '04:00 PM (1.35m)',
    nextLowTide: '09:40 PM (0.30m)',
    tideRangeM: 1.05,
    tideType: 'Semi-diurnal',
    timeline: [
      { time: '06:00', level: 0.35, state: 'Low' },
      { time: '09:00', level: 0.75, state: 'Rising' },
      { time: '12:00', level: 1.10, state: 'Rising' },
      { time: '15:00', level: 1.35, state: 'High' },
      { time: '18:00', level: 0.85, state: 'Falling' },
      { time: '21:00', level: 0.30, state: 'Low' },
      { time: '00:00', level: 0.60, state: 'Rising' },
    ]
  },
  'besant-nagar-south': {
    currentLevelM: 1.08,
    state: 'Rising',
    nextHighTide: '03:52 PM (1.36m)',
    nextLowTide: '09:28 PM (0.33m)',
    tideRangeM: 1.03,
    tideType: 'Semi-diurnal',
    timeline: [
      { time: '06:00', level: 0.36, state: 'Low' },
      { time: '09:00', level: 0.82, state: 'Rising' },
      { time: '12:00', level: 1.12, state: 'Rising' },
      { time: '15:00', level: 1.36, state: 'High' },
      { time: '18:00', level: 0.88, state: 'Falling' },
      { time: '21:00', level: 0.33, state: 'Low' },
      { time: '00:00', level: 0.64, state: 'Rising' },
    ]
  },
  'mahabalipuram-beach': {
    currentLevelM: 1.25,
    state: 'High Tide Nearing',
    nextHighTide: '03:30 PM (1.50m)',
    nextLowTide: '09:10 PM (0.40m)',
    tideRangeM: 1.10,
    tideType: 'Semi-diurnal',
    timeline: [
      { time: '06:00', level: 0.45, state: 'Low' },
      { time: '09:00', level: 0.95, state: 'Rising' },
      { time: '12:00', level: 1.30, state: 'Rising' },
      { time: '15:00', level: 1.50, state: 'High' },
      { time: '18:00', level: 1.05, state: 'Falling' },
      { time: '21:00', level: 0.40, state: 'Low' },
      { time: '00:00', level: 0.75, state: 'Rising' },
    ]
  },
  'silver-beach': {
    currentLevelM: 0.92,
    state: 'Rising Slowly',
    nextHighTide: '04:15 PM (1.20m)',
    nextLowTide: '10:00 PM (0.25m)',
    tideRangeM: 0.95,
    tideType: 'Semi-diurnal',
    timeline: [
      { time: '06:00', level: 0.30, state: 'Low' },
      { time: '09:00', level: 0.65, state: 'Rising' },
      { time: '12:00', level: 0.95, state: 'Rising' },
      { time: '15:00', level: 1.20, state: 'High' },
      { time: '18:00', level: 0.75, state: 'Falling' },
      { time: '21:00', level: 0.25, state: 'Low' },
      { time: '00:00', level: 0.50, state: 'Rising' },
    ]
  }
};
