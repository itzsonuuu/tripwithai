
import { FactData, TravelMode, LocationType, StayType } from '../types';
import { DESTINATIONS } from '../constants';

export const generateFactData = (
  from: string,
  to: string,
  days: number,
  nights: number,
  people: number,
  budget: number,
  travelMode: TravelMode,
  stayType: StayType
): FactData => {
  // Layer 1: Strictly Facts. 
  // Normally would call a Distance API here. Using Mocked Logic for Demo.
  const destInfo = DESTINATIONS[to] || { type: LocationType.TIER_2, distanceDefault: 1000 };
  
  const segments = [
    { name: "Home to Station", mode: TravelMode.RAPIDO, distanceKm: 15 },
    { name: `Train: ${from} to ${to}`, mode: travelMode, distanceKm: destInfo.distanceDefault },
    { name: "Local Commute (Daily Avg)", mode: TravelMode.AUTO, distanceKm: 25 * days },
    { name: "Return Journey", mode: travelMode, distanceKm: destInfo.distanceDefault },
    { name: "Station to Home", mode: TravelMode.RAPIDO, distanceKm: 15 },
  ];

  return {
    tripMeta: {
      from,
      to,
      days,
      nights,
      people,
      budgetPerPerson: budget,
      destinationType: destInfo.type
    },
    segments,
    stayType
  };
};
