
import { TravelMode, LocationType, StayType } from './types';

export const BASE_PRICES = {
  travel: {
    [TravelMode.RAPIDO]: 10,
    [TravelMode.AUTO]: 15,
    [TravelMode.TRAIN_SLEEPER]: 1.5,
    [TravelMode.TRAIN_3AC]: 2.5,
    [TravelMode.BUS]: 2.0,
  },
  food: {
    breakfast: 80,
    lunch: 135,
    dinner: 165,
  },
  stay: {
    [StayType.HOSTEL]: 600,
    [StayType.BUDGET_HOTEL]: 1050,
  }
};

export const MULTIPLIERS: Record<LocationType, number> = {
  [LocationType.METRO]: 1.2,
  [LocationType.TOURIST]: 1.4,
  [LocationType.TIER_2]: 1.0,
  [LocationType.RURAL]: 0.8,
};

// Mock Destination Database for distance and category estimation
export const DESTINATIONS: Record<string, { type: LocationType; distanceDefault: number }> = {
  'Munnar': { type: LocationType.TOURIST, distanceDefault: 1300 },
  'Manali': { type: LocationType.TOURIST, distanceDefault: 2000 },
  'Goa': { type: LocationType.TOURIST, distanceDefault: 1200 },
  'Bangalore': { type: LocationType.METRO, distanceDefault: 800 },
  'Hyderabad': { type: LocationType.METRO, distanceDefault: 500 },
  'Mumbai': { type: LocationType.METRO, distanceDefault: 1000 },
  'Hampi': { type: LocationType.TOURIST, distanceDefault: 900 },
  'Mysore': { type: LocationType.TIER_2, distanceDefault: 450 },
  'Pondicherry': { type: LocationType.TOURIST, distanceDefault: 1100 },
};
