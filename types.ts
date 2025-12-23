
export enum TravelMode {
  RAPIDO = 'Rapido',
  AUTO = 'Auto',
  TRAIN_SLEEPER = 'Train Sleeper',
  TRAIN_3AC = 'Train 3AC',
  BUS = 'Bus'
}

export enum StayType {
  HOSTEL = 'Hostel',
  BUDGET_HOTEL = 'Budget Hotel'
}

export enum LocationType {
  METRO = 'Metro',
  TOURIST = 'Tourist',
  TIER_2 = 'Tier-2',
  RURAL = 'Rural'
}

export interface TripSegment {
  name: string;
  mode: TravelMode;
  distanceKm: number;
}

export interface FactData {
  tripMeta: {
    from: string;
    to: string;
    days: number;
    nights: number;
    people: number;
    budgetPerPerson: number;
    destinationType: LocationType;
  };
  segments: TripSegment[];
  stayType: StayType;
}

export interface CostBreakdownItem {
  item: string;
  formula: string;
  total: number;
}

export interface CostLedger {
  travel: {
    breakdown: CostBreakdownItem[];
    total: number;
  };
  food: {
    breakdown: CostBreakdownItem[];
    total: number;
  };
  stay: {
    breakdown: CostBreakdownItem[];
    total: number;
  };
  grandTotal: number;
  perPersonTotal: number;
}
