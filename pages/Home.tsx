
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section 
        className="relative w-full min-h-[600px] flex flex-col items-center justify-center text-center p-6 bg-cover bg-center"
        style={{
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.55)), url("https://picsum.photos/seed/travel_hero/1920/1080")'
        }}
      >
        <div className="max-w-4xl animate-fade-in-up">
          <h1 className="text-white text-4xl md:text-5xl lg:text-7xl font-black leading-tight mb-6 drop-shadow-lg">
            Explorez le monde avec confiance
          </h1>
          <p className="text-white/90 text-lg md:text-xl font-medium mb-10 max-w-2xl mx-auto drop-shadow-md">
            Votre partenaire de confiance pour les vols, les réservations d'hôtels et les procédures de visa sans stress.
          </p>

          {/* Quick Search Card */}
          <div className="bg-white dark:bg-[#1e293b] p-6 md:p-8 rounded-2xl shadow-2xl flex flex-col lg:flex-row gap-4 items-end max-w-5xl mx-auto">
            <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="text-left flex flex-col gap-2">
                <label className="text-text-main dark:text-white text-sm font-bold">Destination</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-primary">location_on</span>
                  <input className="w-full h-12 pl-10 pr-4 bg-gray-50 dark:bg-slate-800 border-none rounded-lg text-text-main dark:text-white focus:ring-2 focus:ring-primary outline-none" placeholder="Où allez-vous ?" />
                </div>
              </div>
              <div className="text-left flex flex-col gap-2">
                <label className="text-text-main dark:text-white text-sm font-bold">Dates</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-primary">calendar_month</span>
                  <input className="w-full h-12 pl-10 pr-4 bg-gray-50 dark:bg-slate-800 border-none rounded-lg text-text-main dark:text-white focus:ring-2 focus:ring-primary outline-none" placeholder="Départ - Retour" />
                </div>
              </div>
              <div className="text-left flex flex-col gap-2">
                <label className="text-text-main dark:text-white text-sm font-bold">Voyageurs</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-primary">group</span>
                  <input className="w-full h-12 pl-10 pr-4 bg-gray-50 dark:bg-slate-800 border-none rounded-lg text-text-main dark:text-white focus:ring-2 focus:ring-primary outline-none" placeholder="1 Adulte, Économique" />
                </div>
              </div>
            </div>
            <button className="h-12 w-full lg:w-48 bg-primary hover:bg-primary-dark text-white font-bold rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-primary/30">
              <span className="material-symbols-outlined">search</span>
              Rechercher
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 max-w-[1280px] mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black mb-4">Nos Services Premium</h2>
          <p className="text-text-sub dark:text-slate-400 max-w-2xl mx-auto">
            Nous simplifions chaque étape de votre voyage, de la réservation du vol à l'obtention du visa.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Billetterie Aérienne', desc: 'Accédez aux meilleurs tarifs sur toutes les compagnies. Vols directs et options flexibles.', icon: 'airplane_ticket', color: 'bg-green-100 dark:bg-green-900/30 text-primary' },
            { title: 'Hébergement', desc: 'Des hôtels de luxe aux séjours économiques. Nous trouvons l\'endroit parfait pour vous.', icon: 'hotel', color: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600' },
            { title: 'Assistance Visa', desc: 'Ne laissez pas la paperasse gâcher votre voyage. Notre équipe s\'occupe de tout.', icon: 'verified_user', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600' }
          ].map((service, i) => (
            <div key={i} className="group p-8 bg-white dark:bg-[#1a2632] border border-gray-100 dark:border-gray-700 rounded-2xl hover:shadow-xl transition-all duration-300">
              <div className={`size-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${service.color}`}>
                <span className="material-symbols-outlined text-3xl">{service.icon}</span>
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-text-sub dark:text-slate-400 leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-24 px-6 w-full bg-gray-50 dark:bg-[#0d141b]/50">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-black mb-3">Offres Spéciales</h2>
              <p className="text-text-sub dark:text-slate-400">Découvrez nos destinations les plus populaires du moment.</p>
            </div>
            <Link to="/vols" className="text-primary font-bold hover:underline hidden sm:flex items-center gap-1">
              Voir tout <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { city: 'Paris, France', price: '300€', tag: '-20%', type: 'Vol + Hôtel', img: 'paris' },
              { city: 'Dubai, EAU', price: '550€', tag: 'Luxe', type: 'Séjour luxe', img: 'dubai' },
              { city: 'Istanbul, Turquie', price: '400€', tag: 'Nouveau', type: 'Découverte', img: 'istanbul' },
              { city: 'Bali, Indonésie', price: '850€', tag: 'Populaire', type: 'Détente', img: 'bali' }
            ].map((d, i) => (
              <div key={i} className="group relative rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl transition-all">
                <div className="aspect-[4/5] bg-gray-200">
                  <img src={`https://picsum.photos/seed/${d.img}/800/1000`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={d.city} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute top-4 right-4 bg-secondary text-text-main px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                    {d.tag}
                  </div>
                  <div className="absolute bottom-0 left-0 p-6 w-full text-white">
                    <h4 className="text-xl font-bold mb-1">{d.city}</h4>
                    <div className="flex justify-between items-center">
                      <span className="text-sm opacity-80">{d.type}</span>
                      <span className="font-bold text-lg bg-white/10 backdrop-blur-md px-3 py-1 rounded-lg border border-white/20">{d.price}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 px-6 w-full bg-primary text-white text-center overflow-hidden relative">
        <div className="absolute -top-12 -left-12 size-64 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-12 -right-12 size-64 bg-secondary/10 rounded-full blur-3xl" />
        <div className="max-w-2xl mx-auto relative">
          <span className="material-symbols-outlined text-6xl text-secondary mb-6 block">mail</span>
          <h2 className="text-3xl md:text-5xl font-black mb-6">Ne ratez aucune promotion</h2>
          <p className="text-white/80 text-lg mb-10">Inscrivez-vous à notre newsletter pour recevoir les meilleures offres directement dans votre boîte mail.</p>
          <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Votre adresse email" 
              className="flex-1 h-14 px-6 rounded-xl border-none text-text-main focus:ring-4 focus:ring-secondary/50 outline-none"
            />
            <button className="h-14 px-10 bg-secondary hover:bg-secondary-dark text-text-main font-bold rounded-xl transition-all transform active:scale-95 shadow-xl">
              S'inscrire
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
