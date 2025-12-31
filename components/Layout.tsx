
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import AIAssistant from './AIAssistant';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { label: 'Accueil', path: '/' },
    { label: 'Vols', path: '/vols' },
    { label: 'Hôtels', path: '/hotels' },
    { label: 'Visas', path: '/visas' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-[#1a2632] border-b border-[#e7edf3] dark:border-gray-700 shadow-sm">
      <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 text-text-main dark:text-white group">
          <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary transition-colors">
            <span className="material-symbols-outlined filled group-hover:text-white">flight_takeoff</span>
          </div>
          <h2 className="text-lg font-bold leading-tight tracking-tight uppercase">Agence Echater</h2>
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === item.path ? 'text-primary font-bold' : 'text-text-main dark:text-gray-300'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button className="hidden sm:flex text-text-main dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 p-2 rounded-full">
            <span className="material-symbols-outlined">language</span>
          </button>
          <button className="flex items-center justify-center rounded-lg h-10 px-6 bg-secondary text-text-main text-sm font-bold shadow-sm hover:bg-secondary-dark transition-colors">
            Connexion
          </button>
          <button 
            className="md:hidden text-text-main dark:text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className="material-symbols-outlined">{isMenuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white dark:bg-[#1a2632] border-t border-gray-100 dark:border-gray-700 p-4 animate-fade-in-down">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className={`text-sm font-medium px-4 py-2 rounded-lg ${
                  location.pathname === item.path ? 'bg-primary/10 text-primary' : 'text-text-main dark:text-gray-300'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-[#0d141b] pt-16 pb-8 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-text-main dark:text-white">
              <span className="material-symbols-outlined text-primary">public</span>
              <span className="font-bold text-lg uppercase">Agence Echater</span>
            </div>
            <p className="text-text-sub dark:text-slate-400 text-sm leading-relaxed">
              Votre partenaire de voyage de confiance. Nous faisons de vos rêves d'évasion une réalité accessible et sereine.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-text-main dark:text-white">Navigation</h4>
            <nav className="flex flex-col gap-2 text-sm text-text-sub dark:text-slate-400">
              <Link className="hover:text-primary" to="/">Accueil</Link>
              <Link className="hover:text-primary" to="/vols">Vols</Link>
              <Link className="hover:text-primary" to="/hotels">Hôtels</Link>
              <Link className="hover:text-primary" to="/visas">Visas</Link>
              <Link className="hover:text-primary" to="/contact">Contact</Link>
            </nav>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-text-main dark:text-white">Informations</h4>
            <nav className="flex flex-col gap-2 text-sm text-text-sub dark:text-slate-400">
              <a className="hover:text-primary" href="#">Conditions générales</a>
              <a className="hover:text-primary" href="#">Politique de confidentialité</a>
              <a className="hover:text-primary" href="#">FAQ</a>
              <a className="hover:text-primary" href="#">Mentions légales</a>
            </nav>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-text-main dark:text-white">Contact</h4>
            <div className="flex flex-col gap-3 text-sm text-text-sub dark:text-slate-400">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-lg mt-0.5 text-primary">location_on</span>
                <span>Nouakchott, Mauritanie</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-lg text-primary">call</span>
                <span>+222 37 62 02 48 / +222 47 62 02 48</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-lg text-primary">mail</span>
                <span>agenceechater@gmail.com</span>
              </div>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-gray-100 dark:border-gray-800 text-center">
          <p className="text-sm text-text-sub dark:text-slate-500">
            © {new Date().getFullYear()} Agence Echater Voyage et Service. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow relative">
        {children}
        <AIAssistant />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
