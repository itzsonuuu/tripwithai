
import { FactData, CostLedger, CostBreakdownItem, LocationType } from '../types';
import { BASE_PRICES, MULTIPLIERS } from '../constants';

export const calculateCostLedger = (facts: FactData): CostLedger => {
  const { tripMeta, segments, stayType } = facts;
  const multiplier = MULTIPLIERS[tripMeta.destinationType];
  const { people, days, nights } = tripMeta;

  // 1. Travel Costs
  const travelBreakdown: CostBreakdownItem[] = segments.map(seg => {
    const rate = BASE_PRICES.travel[seg.mode];
    const total = seg.distanceKm * rate * people;
    return {
      item: seg.name,
      formula: `₹${rate}/km × ${seg.distanceKm}km × ${people} ppl`,
      total: Math.round(total)
    };
  });
  const travelTotal = travelBreakdown.reduce((sum, item) => sum + item.total, 0);

  // 2. Food Costs (Applied with multiplier for destination)
  const foodItems = [
    { name: 'Breakfast', rate: BASE_PRICES.food.breakfast },
    { name: 'Lunch', rate: BASE_PRICES.food.lunch },
    { name: 'Dinner', rate: BASE_PRICES.food.dinner },
  ];

  const foodBreakdown: CostBreakdownItem[] = foodItems.map(f => {
    const costPerDay = f.rate * multiplier;
    const total = costPerDay * days * people;
    return {
      item: f.name,
      formula: `₹${f.rate} × ${multiplier} (multiplier) × ${days} days × ${people} ppl`,
      total: Math.round(total)
    };
  });
  const foodTotal = foodBreakdown.reduce((sum, item) => sum + item.total, 0);

  // 3. Stay Costs (Applied with multiplier)
  const stayRate = BASE_PRICES.stay[stayType];
  const stayCostPerNight = stayRate * multiplier;
  const stayTotal = stayCostPerNight * nights * people;
  const stayBreakdown: CostBreakdownItem[] = [{
    item: `Accommodation (${stayType})`,
    formula: `₹${stayRate} × ${multiplier} (multiplier) × ${nights} nights × ${people} ppl`,
    total: Math.round(stayTotal)
  }];

  const grandTotal = travelTotal + foodTotal + stayTotal;

  return {
    travel: { breakdown: travelBreakdown, total: travelTotal },
    food: { breakdown: foodBreakdown, total: foodTotal },
    stay: { breakdown: stayBreakdown, total: stayTotal },
    grandTotal,
    perPersonTotal: Math.round(grandTotal / people)
  };
};
