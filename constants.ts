
import { Flight, Hotel, VisaDestination } from './types';

export const FLIGHTS: Flight[] = [
  {
    id: '1',
    airline: 'Air France',
    flightNumber: 'AF 1234',
    departureTime: '08:30',
    arrivalTime: '14:20',
    duration: '7h 50m',
    from: 'CDG',
    to: 'JFK',
    stops: 0,
    price: 450,
    logo: 'AF'
  },
  {
    id: '2',
    airline: 'Delta',
    flightNumber: 'DL 405',
    departureTime: '10:15',
    arrivalTime: '16:40',
    duration: '10h 25m',
    from: 'CDG',
    to: 'JFK',
    stops: 1,
    price: 385,
    logo: 'DL'
  },
  {
    id: '3',
    airline: 'Royal Air Maroc',
    flightNumber: 'AT 890',
    departureTime: '06:00',
    arrivalTime: '14:10',
    duration: '12h 10m',
    from: 'CDG',
    to: 'JFK',
    stops: 1,
    price: 320,
    logo: 'RAM'
  }
];

export const HOTELS: Hotel[] = [
  {
    id: '1',
    name: 'Grand Hôtel Paris Elysées',
    location: 'Champs-Élysées, Paris (0.5 km du centre)',
    rating: 8.9,
    reviews: 1240,
    stars: 5,
    price: 224,
    originalPrice: 280,
    image: 'https://picsum.photos/seed/hotel1/800/600',
    amenities: ['wifi', 'restaurant', 'ac_unit'],
    recommended: true
  },
  {
    id: '2',
    name: 'Hôtel Le Marais Chic',
    location: 'Le Marais, Paris (1.2 km du centre)',
    rating: 8.2,
    reviews: 856,
    stars: 4,
    price: 165,
    image: 'https://picsum.photos/seed/hotel2/800/600',
    amenities: ['wifi', 'local_bar']
  },
  {
    id: '3',
    name: 'Résidence Saint-Michel',
    location: 'Quartier Latin, Paris (0.8 km du centre)',
    rating: 7.8,
    reviews: 420,
    stars: 3,
    price: 110,
    originalPrice: 145,
    image: 'https://picsum.photos/seed/hotel3/800/600',
    amenities: ['wifi', 'kitchen'],
    limitedOffer: true
  }
];

export const VISA_DESTINATIONS: VisaDestination[] = [
  {
    id: '1',
    country: 'France',
    description: 'Visas touristiques, étudiants et regroupement familial. Assistance pour l\'espace Schengen.',
    delay: '15-30 jours',
    tag: 'Schengen',
    image: 'https://picsum.photos/seed/france/600/400'
  },
  {
    id: '2',
    country: 'Canada',
    description: 'Permis d\'études, visas visiteurs et Super Visa pour parents et grands-parents.',
    delay: '30-60 jours',
    image: 'https://picsum.photos/seed/canada/600/400'
  },
  {
    id: '3',
    country: 'Turquie',
    description: 'Traitement rapide pour les visas touristiques et médicaux. Procédure simplifiée.',
    delay: '3-10 jours',
    tag: 'E-Visa Possible',
    image: 'https://picsum.photos/seed/turkey/600/400'
  }
];
