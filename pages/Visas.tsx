
import React from 'react';
import { VISA_DESTINATIONS } from '../constants';

const Visas: React.FC = () => {
  return (
    <div className="bg-white dark:bg-[#0d141b] min-h-screen">
      <section 
        className="relative h-[500px] flex flex-col items-center justify-center text-center p-6 bg-cover bg-center"
        style={{
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url("https://picsum.photos/seed/visa_hero/1920/800")'
        }}
      >
        <div className="max-w-3xl animate-fade-in-up">
          <h1 className="text-white text-4xl md:text-6xl font-black mb-6 drop-shadow-lg">Obtenez votre visa sans stress</h1>
          <p className="text-white/90 text-lg md:text-xl font-medium mb-10 drop-shadow-md">
            Votre passeport vers le monde. Nous gérons vos démarches administratives complexes pour que vous puissiez voyager l'esprit tranquille.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-secondary hover:bg-secondary-dark text-text-main font-black px-10 py-4 rounded-xl shadow-2xl transition-all transform hover:scale-105">
              Commencer la procédure
            </button>
            <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white font-black px-10 py-4 rounded-xl hover:bg-white/20 transition-all">
              Voir les destinations
            </button>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 border-y border-gray-50 dark:border-gray-800">
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {[
            { label: "Taux d'approbation", val: "98%", icon: "verified" },
            { label: "Dossiers traités", val: "5000+", icon: "folder_shared" },
            { label: "D'expérience", val: "10 Ans", icon: "history_edu" }
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-gray-50 dark:bg-[#1a2632]">
              <span className="material-symbols-outlined text-primary text-5xl mb-2">{stat.icon}</span>
              <p className="text-4xl font-black text-primary">{stat.val}</p>
              <p className="text-sm font-bold text-text-sub uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 px-6 max-w-[1280px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-black mb-4">Destinations Populaires</h2>
            <p className="text-text-sub dark:text-slate-400">Explorez les pays pour lesquels nous offrons une assistance complète.</p>
          </div>
          <div className="relative w-full md:w-96">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-text-sub">search</span>
            <input className="w-full h-12 pl-12 pr-4 bg-gray-50 dark:bg-[#1a2632] border-gray-100 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary outline-none font-medium" placeholder="Rechercher un pays (ex: Canada)" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {VISA_DESTINATIONS.map((visa) => (
            <div key={visa.id} className="group bg-white dark:bg-[#1a2632] rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-700 hover:shadow-2xl transition-all flex flex-col">
              <div className="h-64 overflow-hidden relative">
                <img src={visa.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt={visa.country} />
                {visa.tag && (
                  <div className="absolute top-5 right-5 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black text-primary shadow-lg border border-primary/20 uppercase tracking-widest">
                    {visa.tag}
                  </div>
                )}
              </div>
              <div className="p-8 flex flex-col flex-1">
                <h3 className="text-2xl font-black mb-4 group-hover:text-primary transition-colors">{visa.country}</h3>
                <p className="text-text-sub dark:text-slate-400 leading-relaxed mb-8 flex-1">{visa.description}</p>
                <div className="pt-6 border-t border-gray-50 dark:border-gray-700 flex justify-between items-center">
                  <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <span className="material-symbols-outlined text-sm text-primary">schedule</span>
                    <span className="text-xs font-black text-text-sub uppercase tracking-tighter">Délai: {visa.delay}</span>
                  </div>
                  <button className="text-primary font-black text-sm flex items-center gap-1 hover:gap-2 transition-all">
                    Détails <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quote Form */}
      <section className="py-24 px-6 bg-gray-50 dark:bg-[#0d141b]/50">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-3xl md:text-5xl font-black mb-8">Comment ça marche ?</h2>
            <div className="space-y-8">
              {[
                { title: 'Consultation Initiale', desc: 'Analyse de votre profil pour déterminer la catégorie de visa adaptée.', icon: 'chat' },
                { title: 'Préparation du Dossier', desc: 'Checklist personnalisée et vérification de conformité.', icon: 'assignment' },
                { title: 'Dépôt de la Demande', desc: 'Prise de rendez-vous et suivi en temps réel.', icon: 'send' }
              ].map((step, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="size-16 shrink-0 rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <span className="material-symbols-outlined text-3xl">{step.icon}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-black mb-2">{step.title}</h3>
                    <p className="text-text-sub dark:text-slate-400 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-[#1a2632] p-10 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-700 relative overflow-hidden">
            <div className="absolute top-0 right-0 size-32 bg-primary/5 rounded-full blur-2xl -mr-10 -mt-10" />
            <h3 className="text-2xl font-black mb-4">Besoin d'un devis ?</h3>
            <p className="text-text-sub mb-10 text-sm">Remplissez ce formulaire pour recevoir une estimation gratuite.</p>
            <form className="space-y-6">
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-text-sub mb-2">Nom Complet</label>
                <input className="w-full h-14 px-5 bg-gray-50 dark:bg-gray-800 border-none rounded-xl font-bold focus:ring-2 focus:ring-primary outline-none" placeholder="Votre nom" />
              </div>
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-text-sub mb-2">Téléphone</label>
                <input className="w-full h-14 px-5 bg-gray-50 dark:bg-gray-800 border-none rounded-xl font-bold focus:ring-2 focus:ring-primary outline-none" placeholder="06 XX XX XX XX" />
              </div>
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-text-sub mb-2">Destination</label>
                <select className="w-full h-14 px-5 bg-gray-50 dark:bg-gray-800 border-none rounded-xl font-bold focus:ring-2 focus:ring-primary outline-none cursor-pointer">
                  <option>France</option>
                  <option>Canada</option>
                  <option>USA</option>
                  <option>Turquie</option>
                </select>
              </div>
              <button className="w-full h-14 bg-secondary hover:bg-secondary-dark text-text-main font-black rounded-xl shadow-xl transition-all transform active:scale-95">
                Demander mon devis
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Visas;
