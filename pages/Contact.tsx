
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="bg-white dark:bg-[#0d141b] min-h-screen">
      <section 
        className="relative h-[400px] flex items-center justify-center text-center p-6 bg-cover bg-center"
        style={{
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.65)), url("https://picsum.photos/seed/contact_hero/1920/600")'
        }}
      >
        <div className="max-w-4xl animate-fade-in-up">
          <h1 className="text-white text-4xl md:text-6xl font-black mb-6">Contactez-nous</h1>
          <p className="text-white/90 text-xl font-normal max-w-2xl mx-auto">
            Nous sommes là pour organiser votre prochain voyage de rêve, du vol à l'hôtel en passant par le visa.
          </p>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5 flex flex-col gap-12">
            <div>
              <h2 className="text-3xl font-black mb-6">Informations de contact</h2>
              <p className="text-text-sub dark:text-slate-400 text-lg leading-relaxed">
                Retrouvez-nous à notre agence ou contactez-nous directement pour une assistance immédiate.
              </p>
            </div>

            <div className="space-y-6">
              {[
                { title: 'Adresse', val: 'Nouakchott, Mauritanie', icon: 'location_on', sub: 'Ouvert Sam-Jeu 9h-18h' },
                { title: 'Téléphone', val: '+222 37 62 02 48 / +222 47 62 02 48', icon: 'call', sub: 'Assistance 24/7 pour nos clients' },
                { title: 'Email', val: 'agenceechater@gmail.com', icon: 'mail', sub: 'Réponse sous 24h ouvrées' }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 p-6 bg-gray-50 dark:bg-[#1a2632] border border-gray-100 dark:border-gray-700 rounded-3xl hover:shadow-xl transition-all group">
                  <div className="size-14 shrink-0 rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                    <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-black mb-1">{item.title}</h3>
                    <p className="text-text-main dark:text-white font-bold mb-1">{item.val}</p>
                    <p className="text-xs text-text-sub font-medium">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="relative h-[300px] w-full rounded-3xl overflow-hidden shadow-2xl border border-gray-100 dark:border-gray-700">
               <img src="https://picsum.photos/seed/map_nouakchott/800/600" className="w-full h-full object-cover grayscale opacity-50" alt="Map" />
               <div className="absolute inset-0 flex items-center justify-center">
                  <button className="bg-white dark:bg-gray-800 px-8 py-4 rounded-2xl font-black text-primary shadow-2xl flex items-center gap-3 hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined">map</span>
                    Localisation Agence
                  </button>
               </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-[#1a2632] p-8 md:p-12 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-700 sticky top-24">
              <h2 className="text-2xl font-black mb-4">Envoyez-nous un message</h2>
              <p className="text-text-sub mb-10 text-sm">Remplissez le formulaire ci-dessous et notre équipe vous répondra dans les plus brefs délais.</p>

              {submitted ? (
                <div className="p-8 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 rounded-2xl flex flex-col items-center text-center animate-bounce">
                  <span className="material-symbols-outlined text-6xl mb-4 filled">check_circle</span>
                  <h3 className="text-xl font-black mb-2">Message envoyé !</h3>
                  <p>Merci pour votre message. Nous vous répondrons très bientôt.</p>
                </div>
              ) : (
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-text-sub">Nom complet</label>
                      <input 
                        required
                        className="w-full h-14 px-5 bg-gray-50 dark:bg-gray-800 border-none rounded-xl font-bold focus:ring-2 focus:ring-primary outline-none" 
                        placeholder="Votre nom"
                        value={formState.name}
                        onChange={(e) => setFormState({...formState, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-text-sub">Adresse email</label>
                      <input 
                        required
                        type="email"
                        className="w-full h-14 px-5 bg-gray-50 dark:bg-gray-800 border-none rounded-xl font-bold focus:ring-2 focus:ring-primary outline-none" 
                        placeholder="votre@email.com"
                        value={formState.email}
                        onChange={(e) => setFormState({...formState, email: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-text-sub">Sujet</label>
                    <select 
                      className="w-full h-14 px-5 bg-gray-50 dark:bg-gray-800 border-none rounded-xl font-bold focus:ring-2 focus:ring-primary outline-none cursor-pointer"
                      value={formState.subject}
                      onChange={(e) => setFormState({...formState, subject: e.target.value})}
                    >
                      <option value="">Sélectionnez un service</option>
                      <option value="flights">Réservation de Vol</option>
                      <option value="hotels">Hôtels & Hébergement</option>
                      <option value="visa">Assistance Visa</option>
                      <option value="other">Autre demande</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-text-sub">Message</label>
                    <textarea 
                      required
                      className="w-full px-5 py-4 bg-gray-50 dark:bg-gray-800 border-none rounded-xl font-bold focus:ring-2 focus:ring-primary outline-none min-h-[150px] resize-none" 
                      placeholder="Comment pouvons-nous vous aider ?"
                      value={formState.message}
                      onChange={(e) => setFormState({...formState, message: e.target.value})}
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <input type="checkbox" required className="size-5 rounded border-gray-300 text-primary focus:ring-primary" id="consent" />
                    <label htmlFor="consent" className="text-sm font-medium text-text-sub">J'accepte le traitement de mes données personnelles.</label>
                  </div>
                  <button className="w-full h-14 bg-secondary hover:bg-secondary-dark text-text-main font-black rounded-xl shadow-xl transition-all transform active:scale-95">
                    Envoyer le message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
