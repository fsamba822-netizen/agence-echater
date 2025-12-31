
export enum TripType {
  ROUND_TRIP = 'roundtrip',
  ONE_WAY = 'oneway',
  MULTI = 'multi'
}

export interface Flight {
  id: string;
  airline: string;
  flightNumber: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  from: string;
  to: string;
  stops: number;
  price: number;
  logo: string;
}

export interface Hotel {
  id: string;
  name: string;
  location: string;
  rating: number;
  reviews: number;
  stars: number;
  price: number;
  originalPrice?: number;
  image: string;
  amenities: string[];
  recommended?: boolean;
  limitedOffer?: boolean;
}

export interface VisaDestination {
  id: string;
  country: string;
  description: string;
  delay: string;
  tag?: string;
  image: string;
}
