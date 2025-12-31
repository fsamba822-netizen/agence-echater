
import React, { useState, useMemo } from 'react';
import { HOTELS } from '../constants';

const Hotels: React.FC = () => {
  const [minRating, setMinRating] = useState(0);
  const [maxPrice, setMaxPrice] = useState(500);
  const [selectedStars, setSelectedStars] = useState<number[]>([]);

  const filteredHotels = useMemo(() => {
    return HOTELS.filter(hotel => {
      const priceMatch = hotel.price <= maxPrice;
      const ratingMatch = hotel.rating >= minRating;
      const starMatch = selectedStars.length === 0 || selectedStars.includes(hotel.stars);
      return priceMatch && ratingMatch && starMatch;
    });
  }, [minRating, maxPrice, selectedStars]);

  const toggleStar = (star: number) => {
    setSelectedStars(prev => 
      prev.includes(star) ? prev.filter(s => s !== star) : [...prev, star]
    );
  };

  return (
    <div className="bg-gray-50 dark:bg-[#0d141b] min-h-screen">
      <section 
        className="relative h-[400px] flex flex-col items-center justify-center text-center p-6 bg-cover bg-center"
        style={{
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url("https://picsum.photos/seed/hotel_hero/1920/600")'
        }}
      >
        <div className="z-10 max-w-3xl">
          <h1 className="text-white text-4xl md:text-6xl font-black mb-4">Trouvez votre séjour idéal</h1>
          <p className="text-white/90 text-lg">Réservez les meilleurs hôtels aux meilleurs prix dans le monde entier</p>
        </div>

        {/* Search Input Bar */}
        <div className="absolute -bottom-8 w-full max-w-[1000px] px-6">
          <div className="bg-white dark:bg-[#1a2632] p-2 rounded-2xl shadow-2xl flex flex-col lg:flex-row gap-2 border border-white/10">
            <div className="flex-1 relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-primary">location_on</span>
              <input className="w-full h-14 pl-10 pr-4 bg-gray-50 dark:bg-gray-800 border-none rounded-xl text-sm font-bold" defaultValue="Paris, France" />
            </div>
            <div className="flex-1 relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-primary">calendar_month</span>
              <input className="w-full h-14 pl-10 pr-4 bg-gray-50 dark:bg-gray-800 border-none rounded-xl text-sm font-bold" defaultValue="12 Juil - 19 Juil" />
            </div>
            <button className="h-14 px-10 bg-primary hover:bg-primary-dark text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all">
              <span className="material-symbols-outlined">search</span>
              Rechercher
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-6 py-20 flex flex-col lg:flex-row gap-10">
        <aside className="w-full lg:w-[280px] space-y-8">
          <div className="space-y-10">
            <div className="flex items-center justify-between">
              <h3 className="font-black text-lg">Filtrer par</h3>
              <button 
                onClick={() => { setMinRating(0); setMaxPrice(500); setSelectedStars([]); }}
                className="text-xs font-bold text-primary hover:underline"
              >
                Réinitialiser
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="font-bold text-sm mb-4">Budget Max ({maxPrice}€)</h4>
                <input 
                  type="range" 
                  min="50" 
                  max="500" 
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary" 
                />
              </div>

              <div>
                <h4 className="font-bold text-sm mb-4">Note minimale ({minRating}+)</h4>
                <input 
                  type="range" 
                  min="0" 
                  max="10" 
                  step="0.5"
                  value={minRating}
                  onChange={(e) => setMinRating(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-secondary" 
                />
              </div>

              <div>
                <h4 className="font-bold text-sm mb-4">Étoiles</h4>
                <div className="space-y-3">
                  {[5, 4, 3, 2].map(s => (
                    <label key={s} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        checked={selectedStars.includes(s)}
                        onChange={() => toggleStar(s)}
                        className="size-5 rounded border-gray-300 text-primary focus:ring-primary" 
                      />
                      <div className="flex text-secondary">
                        {Array.from({length: s}).map((_, i) => (
                          <span key={i} className="material-symbols-outlined filled text-sm">star</span>
                        ))}
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </aside>

        <main className="flex-1">
          <div className="flex flex-col sm:flex-row items-center justify-between mb-8">
            <h2 className="text-2xl font-black">Résultats : {filteredHotels.length} hôtels trouvés</h2>
          </div>

          <div className="space-y-6">
            {filteredHotels.length > 0 ? filteredHotels.map((hotel) => (
              <article key={hotel.id} className="bg-white dark:bg-[#1a2632] border border-gray-100 dark:border-gray-700 rounded-2xl overflow-hidden flex flex-col md:flex-row hover:shadow-2xl transition-all group animate-fade-in-up">
                <div className="w-full md:w-80 h-64 md:h-auto overflow-hidden relative">
                  <img src={hotel.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={hotel.name} />
                  {hotel.recommended && (
                    <div className="absolute top-4 left-4 bg-secondary text-text-main px-3 py-1 rounded-lg text-xs font-black flex items-center gap-2 shadow-lg">
                      <span className="material-symbols-outlined text-sm">thumb_up</span>
                      Favori
                    </div>
                  )}
                </div>
                <div className="flex-1 p-8 flex flex-col">
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <div>
                      <div className="flex gap-1 text-secondary mb-2">
                        {Array.from({length: hotel.stars}).map((_, i) => (
                          <span key={i} className="material-symbols-outlined filled text-xs">star</span>
                        ))}
                      </div>
                      <h3 className="text-2xl font-black mb-2 group-hover:text-primary transition-colors">{hotel.name}</h3>
                      <div className="flex items-center text-sm text-text-sub font-bold">
                        <span className="material-symbols-outlined text-lg mr-1 text-primary">location_on</span>
                        {hotel.location}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="font-black text-sm">{hotel.rating >= 8.5 ? 'Excellent' : 'Très bien'}</p>
                        <p className="text-xs text-text-sub font-medium">{hotel.reviews} avis</p>
                      </div>
                      <div className="size-12 rounded-xl bg-primary text-white flex items-center justify-center font-black text-lg shadow-lg">
                        {hotel.rating}
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto pt-6 border-t border-gray-50 dark:border-gray-700 flex items-end justify-between">
                    <div className="flex gap-4">
                      {hotel.amenities.slice(0, 3).map((a, i) => (
                        <span key={i} className="material-symbols-outlined text-primary" title={a}>{a}</span>
                      ))}
                    </div>
                    <div className="text-right flex flex-col items-end gap-1">
                      <span className="text-3xl font-black text-secondary-dark">{hotel.price}€</span>
                      <p className="text-[10px] font-bold text-text-sub uppercase">Prix par nuit</p>
                      <button className="mt-2 bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-xl font-black text-xs shadow-lg transition-all transform active:scale-95">
                        Réserver
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            )) : (
              <div className="p-12 text-center bg-white dark:bg-[#1a2632] rounded-3xl border border-dashed border-gray-200 dark:border-gray-700">
                <span className="material-symbols-outlined text-6xl text-gray-300 mb-4">hotel_class</span>
                <h3 className="text-xl font-bold mb-2">Aucun hôtel ne correspond</h3>
                <p className="text-text-sub">Ajustez vos critères de recherche.</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Hotels;
