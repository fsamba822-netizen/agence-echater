
import React, { useState, useMemo } from 'react';
import { FLIGHTS } from '../constants';
import { TripType } from '../types';

const Flights: React.FC = () => {
  const [tripType, setTripType] = useState<TripType>(TripType.ROUND_TRIP);
  const [selectedAirlines, setSelectedAirlines] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [stops, setStops] = useState<number | null>(null);

  const filteredResults = useMemo(() => {
    return FLIGHTS.filter(flight => {
      const priceMatch = flight.price <= maxPrice;
      const airlineMatch = selectedAirlines.length === 0 || selectedAirlines.includes(flight.airline);
      const stopMatch = stops === null || flight.stops === stops;
      return priceMatch && airlineMatch && stopMatch;
    });
  }, [selectedAirlines, maxPrice, stops]);

  const toggleAirline = (airline: string) => {
    setSelectedAirlines(prev => 
      prev.includes(airline) ? prev.filter(a => a !== airline) : [...prev, airline]
    );
  };

  return (
    <div className="bg-gray-50 dark:bg-[#0d141b] min-h-screen">
      {/* Search Banner */}
      <section className="bg-primary pt-12 pb-24 px-6">
        <div className="max-w-[1280px] mx-auto text-center text-white mb-10">
          <h1 className="text-3xl md:text-5xl font-black mb-4">Votre prochain voyage commence ici</h1>
          <p className="text-white/80 text-lg">Réservez vos vols au meilleur prix avec l'Agence Echater</p>
        </div>

        <div className="max-w-[1100px] mx-auto bg-white dark:bg-[#1a2632] rounded-2xl shadow-2xl p-6 border border-white/10">
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <div className="flex bg-gray-100 dark:bg-gray-800 p-1 rounded-xl">
              {(Object.values(TripType)).map(type => (
                <button
                  key={type}
                  onClick={() => setTripType(type)}
                  className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${
                    tripType === type ? 'bg-white dark:bg-slate-700 text-primary shadow-sm' : 'text-text-sub dark:text-gray-400'
                  }`}
                >
                  {type === TripType.ROUND_TRIP ? 'Aller-retour' : type === TripType.ONE_WAY ? 'Aller-simple' : 'Multi-destinations'}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-3 relative">
              <label className="absolute -top-2.5 left-3 bg-white dark:bg-[#1a2632] px-1 text-[10px] font-bold text-primary uppercase tracking-wider">Départ</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-sub">flight_takeoff</span>
                <input className="w-full h-14 pl-10 pr-4 bg-gray-50 dark:bg-gray-800 border-gray-100 dark:border-gray-700 rounded-xl font-bold" defaultValue="Paris (CDG)" />
              </div>
            </div>
            <div className="lg:col-span-1 flex items-center justify-center -mx-4 z-10 hidden lg:flex">
              <button className="bg-white dark:bg-gray-700 border border-gray-100 dark:border-gray-600 rounded-full p-2 shadow-md hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-primary">sync_alt</span>
              </button>
            </div>
            <div className="lg:col-span-3 relative">
              <label className="absolute -top-2.5 left-3 bg-white dark:bg-[#1a2632] px-1 text-[10px] font-bold text-primary uppercase tracking-wider">Arrivée</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-sub">flight_land</span>
                <input className="w-full h-14 pl-10 pr-4 bg-gray-50 dark:bg-gray-800 border-gray-100 dark:border-gray-700 rounded-xl font-bold" defaultValue="New York (JFK)" />
              </div>
            </div>
            <div className="lg:col-span-3 grid grid-cols-2 gap-2">
              <div className="relative">
                <label className="absolute -top-2.5 left-3 bg-white dark:bg-[#1a2632] px-1 text-[10px] font-bold text-primary uppercase tracking-wider">Aller</label>
                <input className="w-full h-14 px-4 bg-gray-50 dark:bg-gray-800 border-gray-100 dark:border-gray-700 rounded-xl font-bold" type="text" defaultValue="15 Juil 24" />
              </div>
              <div className="relative">
                <label className="absolute -top-2.5 left-3 bg-white dark:bg-[#1a2632] px-1 text-[10px] font-bold text-primary uppercase tracking-wider">Retour</label>
                <input className="w-full h-14 px-4 bg-gray-50 dark:bg-gray-800 border-gray-100 dark:border-gray-700 rounded-xl font-bold" type="text" defaultValue="29 Juil 24" />
              </div>
            </div>
            <div className="lg:col-span-2">
              <button className="w-full h-14 bg-primary hover:bg-primary-dark text-white font-bold rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
                <span className="material-symbols-outlined">search</span>
                Rechercher
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Results Content */}
      <div className="max-w-[1280px] mx-auto px-6 py-12 flex flex-col lg:flex-row gap-8 -mt-10">
        <aside className="w-full lg:w-1/4 space-y-6">
          <div className="bg-white dark:bg-[#1a2632] p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold">Filtres</h3>
              <button 
                onClick={() => { setSelectedAirlines([]); setMaxPrice(1000); setStops(null); }}
                className="text-primary text-xs font-bold hover:underline"
              >
                Réinitialiser
              </button>
            </div>
            
            <div className="space-y-8">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-bold">Prix Max ({maxPrice}€)</span>
                  <span className="material-symbols-outlined text-text-sub">expand_less</span>
                </div>
                <input 
                  type="range" 
                  min="300" 
                  max="1000" 
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-primary" 
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-bold">Escales</span>
                  <span className="material-symbols-outlined text-text-sub">expand_less</span>
                </div>
                <div className="space-y-3">
                  {[
                    { label: 'Direct', val: 0 },
                    { label: '1 Escale', val: 1 },
                    { label: '2+ Escales', val: 2 }
                  ].map((s, i) => (
                    <label key={i} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="radio" 
                        name="stops"
                        checked={stops === s.val}
                        onChange={() => setStops(s.val)}
                        className="size-5 rounded-full border-gray-300 text-primary focus:ring-primary" 
                      />
                      <span className="text-sm font-medium text-text-sub group-hover:text-text-main dark:group-hover:text-white transition-colors">{s.label}</span>
                    </label>
                  ))}
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input 
                      type="radio" 
                      name="stops"
                      checked={stops === null}
                      onChange={() => setStops(null)}
                      className="size-5 rounded-full border-gray-300 text-primary focus:ring-primary" 
                    />
                    <span className="text-sm font-medium text-text-sub group-hover:text-text-main dark:group-hover:text-white transition-colors">Tous</span>
                  </label>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-bold">Compagnies</span>
                  <span className="material-symbols-outlined text-text-sub">expand_less</span>
                </div>
                <div className="space-y-3">
                  {['Air France', 'Delta', 'Royal Air Maroc'].map((airline, i) => (
                    <label key={i} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        checked={selectedAirlines.includes(airline)}
                        onChange={() => toggleAirline(airline)}
                        className="size-5 rounded border-gray-300 text-primary focus:ring-primary" 
                      />
                      <span className="text-sm font-medium text-text-sub group-hover:text-text-main dark:group-hover:text-white transition-colors">{airline}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </aside>

        <main className="flex-1 space-y-4">
          <div className="bg-white dark:bg-[#1a2632] p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-between">
            <p className="text-sm font-medium">
              <span className="font-black">{filteredResults.length} résultats</span> trouvés
            </p>
          </div>

          {filteredResults.length > 0 ? filteredResults.map((flight) => (
            <div key={flight.id} className="bg-white dark:bg-[#1a2632] p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all group animate-fade-in-up">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="w-full md:w-48 flex items-center gap-4">
                  <div className="size-14 rounded-full bg-primary/10 flex items-center justify-center font-black text-primary text-lg shadow-inner">
                    {flight.logo}
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{flight.airline}</h4>
                    <p className="text-xs text-text-sub font-medium">{flight.flightNumber}</p>
                  </div>
                </div>

                <div className="flex-1 w-full">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-left">
                      <p className="text-2xl font-black">{flight.departureTime}</p>
                      <p className="text-sm text-text-sub font-bold">{flight.from}</p>
                    </div>
                    <div className="flex-1 flex flex-col items-center px-10">
                      <span className="text-xs text-text-sub font-bold mb-2">{flight.duration}</span>
                      <div className="relative w-full h-px bg-gray-200 dark:bg-gray-700">
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 size-2.5 bg-gray-300 dark:bg-gray-600 rounded-full" />
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 size-2.5 bg-primary rounded-full shadow-lg shadow-primary/40" />
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-gray-800 px-3 py-1 border border-gray-200 dark:border-gray-700 rounded-full text-[10px] font-black uppercase tracking-tighter">
                          {flight.stops === 0 ? <span className="text-primary">Direct</span> : <span className="text-secondary-dark">{flight.stops} Escale</span>}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-black">{flight.arrivalTime}</p>
                      <p className="text-sm text-text-sub font-bold">{flight.to}</p>
                    </div>
                  </div>
                </div>

                <div className="w-full md:w-48 md:border-l border-gray-100 dark:border-gray-700 md:pl-8 flex flex-row md:flex-col items-center md:items-end justify-between gap-4">
                  <div className="text-right">
                    <p className="text-3xl font-black text-primary">{flight.price} €</p>
                    <p className="text-xs text-text-sub font-medium">par voyageur</p>
                  </div>
                  <button className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-xl font-black text-sm transition-all transform active:scale-95 shadow-lg shadow-primary/20">
                    Réserver
                  </button>
                </div>
              </div>
            </div>
          )) : (
            <div className="p-12 text-center bg-white dark:bg-[#1a2632] rounded-3xl border border-dashed border-gray-200 dark:border-gray-700">
              <span className="material-symbols-outlined text-6xl text-gray-300 mb-4">search_off</span>
              <h3 className="text-xl font-bold mb-2">Aucun vol trouvé</h3>
              <p className="text-text-sub">Essayez de modifier vos filtres pour voir plus de résultats.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Flights;
