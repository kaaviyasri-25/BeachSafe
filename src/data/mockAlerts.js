/**
 * Mock Safety Advisories & Alert Bulletins
 */

export const mockAlerts = {
  'marina-beach': [
    {
      id: 'alert-mb-01',
      severity: 'Warning', // Critical, Warning, Caution, Info
      type: 'Rip Current Hazard',
      title: 'Strong Rip Current Alert',
      message: 'Persistent strong undercurrents detected near South Lighthouse breakwater. Non-swimmers must stay out of deep surf.',
      issuedTime: 'Today at 07:00 AM',
      active: true,
    },
    {
      id: 'alert-mb-02',
      severity: 'Caution',
      type: 'Crowd Advisory',
      title: 'Heavy Evening Crowd Expected',
      message: 'High visitor density expected between 4:30 PM and 7:30 PM. Keep children close and observe lifeguard flags.',
      issuedTime: 'Today at 10:00 AM',
      active: true,
    }
  ],
  'elliots-beach': [
    {
      id: 'alert-eb-01',
      severity: 'Info',
      type: 'Normal Operations',
      title: 'Lifeguard Patrol Active',
      message: 'Lifeguards on duty from 06:00 AM to 07:00 PM. Yellow flag flying: Swim only in designated green zone.',
      issuedTime: 'Today at 06:00 AM',
      active: true,
    }
  ],
  'kovalam-beach': [
    {
      id: 'alert-kb-01',
      severity: 'Caution',
      type: 'High Swell Set',
      title: 'Mid-afternoon Swell Increase',
      message: 'Offshore swell height expected to reach 1.6m by 03:00 PM. Beginner surfers advised to stay within bay shallow line.',
      issuedTime: 'Today at 08:30 AM',
      active: true,
    }
  ],
  'besant-nagar-south': [],
  'mahabalipuram-beach': [
    {
      id: 'alert-mp-01',
      severity: 'Warning',
      type: 'Shore Break & Rock Hazard',
      title: 'Heavy Wave Dump near Temple Rocks',
      message: 'Steep beach gradient causing sharp shorebreak waves. Avoid swimming within 100m of temple rock barriers.',
      issuedTime: 'Today at 07:45 AM',
      active: true,
    }
  ],
  'silver-beach': []
};
