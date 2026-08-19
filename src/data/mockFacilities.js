/**
 * Mock Beach Facilities & Amenities Checklist
 */

export const mockFacilities = {
  'marina-beach': {
    restrooms: { available: true, quality: 'Moderate', note: 'Public pay & use toilets at 3 main entrances' },
    showers: { available: true, quality: 'Basic', note: 'Outdoor freshwater rinse posts' },
    parking: { available: true, capacity: '500+ Vehicles', fee: 'Paid Municipal Parking' },
    lifeguards: { available: true, activeHours: '06:00 AM - 07:00 PM', towerCount: 8 },
    firstAid: { available: true, location: 'Central Patrol Tower near Anna Memorial' },
    foodStalls: { available: true, variety: 'High (Snack Counters, Sundal, Juices)' },
    accessibility: { available: true, ramps: true, wheelchairPath: 'Wooden ramp deck to shore' },
    equipmentRental: { available: false, note: 'No formal surfboard/gear rental available' }
  },
  'elliots-beach': {
    restrooms: { available: true, quality: 'Good', note: 'Clean bio-toilets near Schmidt Memorial' },
    showers: { available: true, quality: 'Good', note: 'Pay & use indoor shower rooms' },
    parking: { available: true, capacity: '200 Vehicles', fee: 'Street & Dedicated Lot' },
    lifeguards: { available: true, activeHours: '06:00 AM - 07:00 PM', towerCount: 5 },
    firstAid: { available: true, location: 'Besant Nagar Coastal Police Post' },
    foodStalls: { available: true, variety: 'High (Cafes, Restaurants, Local Vendors)' },
    accessibility: { available: true, ramps: true, wheelchairPath: 'Paved promenade access' },
    equipmentRental: { available: true, note: 'Bicycles, beach umbrellas, volleyballs' }
  },
  'kovalam-beach': {
    restrooms: { available: true, quality: 'Good', note: 'Surf club & public restroom facility' },
    showers: { available: true, quality: 'Good', note: 'Freshwater showers at Surf School' },
    parking: { available: true, capacity: '150 Vehicles', fee: 'Village Entry Parking Fee' },
    lifeguards: { available: true, activeHours: '06:00 AM - 06:30 PM', towerCount: 6 },
    firstAid: { available: true, location: 'Covelong Surf Turf First Aid Station' },
    foodStalls: { available: true, variety: 'Moderate (Seafood Shacks & Juice Bars)' },
    accessibility: { available: true, ramps: false, wheelchairPath: 'Sandy approach path' },
    equipmentRental: { available: true, note: 'Surfboards, Stand-Up Paddleboards, Kayaks' }
  },
  'besant-nagar-south': {
    restrooms: { available: true, quality: 'Moderate', note: 'Public toilets near main road intersection' },
    showers: { available: false, quality: 'N/A', note: 'No public shower stalls' },
    parking: { available: true, capacity: '100 Vehicles', fee: 'Free Street Parking' },
    lifeguards: { available: true, activeHours: '06:00 AM - 06:00 PM', towerCount: 3 },
    firstAid: { available: true, location: 'Patrol Vehicle' },
    foodStalls: { available: true, variety: 'Low (Juice & Tender Coconut Stalls)' },
    accessibility: { available: true, ramps: true, wheelchairPath: 'Paved promenade' },
    equipmentRental: { available: false, note: 'None' }
  },
  'mahabalipuram-beach': {
    restrooms: { available: true, quality: 'Good', note: 'Tourism complex public restrooms' },
    showers: { available: true, quality: 'Moderate', note: 'Rinse station near beach walkway' },
    parking: { available: true, capacity: '300 Vehicles', fee: 'Paid Municipal Tourist Parking' },
    lifeguards: { available: true, activeHours: '07:00 AM - 06:00 PM', towerCount: 4 },
    firstAid: { available: true, location: 'Tourist Information Booth' },
    foodStalls: { available: true, variety: 'High (Seafood Restaurants & Craft Shops)' },
    accessibility: { available: true, ramps: true, wheelchairPath: 'Stone paved temple path' },
    equipmentRental: { available: true, note: 'Surfing boards & bodyboards' }
  },
  'silver-beach': {
    restrooms: { available: true, quality: 'Good', note: 'District Tourism Corporation restrooms' },
    showers: { available: true, quality: 'Good', note: 'Estuary Park shower complex' },
    parking: { available: true, capacity: '400 Vehicles', fee: 'Paid Park Parking' },
    lifeguards: { available: true, activeHours: '06:00 AM - 06:30 PM', towerCount: 4 },
    firstAid: { available: true, location: 'Beach Administration Office' },
    foodStalls: { available: true, variety: 'Moderate (Boating Complex Canteen)' },
    accessibility: { available: true, ramps: true, wheelchairPath: 'Park walkway to shore' },
    equipmentRental: { available: true, note: 'Pedal boats & motorboat rides' }
  }
};
