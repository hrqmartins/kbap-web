import { useState } from 'react';
import { Link } from 'react-router-dom';
import logoKbap from '../assets/Logotipo.png';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full pt-8 pb-4 px-4 relative flex flex-col items-center text-center z-40">
      
      {/* Botão Menu Hambúrguer */}
      <div className="absolute top-6 right-4 z-50">
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)} 
          className="p-2 text-brand-navy focus:outline-none"
          aria-label="Abrir menu"
        >
          {isMenuOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          )}
        </button>
      </div>

      {/* Dropdown Menu (Rotas Futuras) */}
      {isMenuOpen && (
        <nav className="absolute top-16 right-4 bg-brand-cream border border-brand-red/20 shadow-xl rounded-lg py-2 w-48 z-40 flex flex-col text-right animate-fade-in">
          <Link to="/" onClick={() => setIsMenuOpen(false)} className="px-4 py-3 hover:bg-brand-red hover:text-brand-cream text-brand-navy font-bold transition-colors">
            Cardápio
          </Link>
          <Link to="/sobre" onClick={() => setIsMenuOpen(false)} className="px-4 py-3 hover:bg-brand-red hover:text-brand-cream text-brand-navy font-bold transition-colors">
            Nossa História
          </Link>
        </nav>
      )}

      {/* Logotipo e Título */}
      <div className="animate-zoom-in mt-4 mb-5 rounded-full border-4 border-brand-cream/60 bg-brand-navy p-2 shadow-float-lg md:mt-0">
        <img
          src={logoKbap}
          alt="K-BAP Korean Fried Chicken"
          className="w-28 drop-shadow-md md:w-32"
        />
      </div>

      <h1
        style={{ animationDelay: '140ms' }}
        className="animate-fade-in-up text-2xl font-black uppercase italic tracking-wider text-brand-red drop-shadow-sm md:text-4xl"
      >
        O Verdadeiro
        <br />
        <span className="text-brand-navy">Frango Frito Coreano</span>
      </h1>
    </header>
  );
}