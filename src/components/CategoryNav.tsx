import { useEffect, useState } from 'react';
import { useActiveSection } from '../hooks/useReveal';

const categories = [
  { id: 'frangos', label: 'Frangos' },
  { id: 'molhos', label: 'Molhos' },
  { id: 'bebidas', label: 'Bebidas' },
];

// Constante de módulo: evita recriar o array a cada render (o hook depende dele).
const CATEGORY_IDS = categories.map((c) => c.id);

const SCROLL_OFFSET = 96; // altura da nav grudada + respiro

export default function CategoryNav() {
  const activeId = useActiveSection(CATEGORY_IDS, SCROLL_OFFSET + 40);
  const [isStuck, setIsStuck] = useState(false);

  // Detecta quando a barra "gruda" para intensificar sombra e blur.
  useEffect(() => {
    const onScroll = () => setIsStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;

    const offsetPosition =
      element.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;

    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
  };

  return (
    <nav
      aria-label="Categorias do cardápio"
      className={[
        // Sem fundo próprio: as ondas continuam visíveis atrás.
        // O "vidro" mora nas pílulas, não numa caixa retangular.
        'sticky top-0 z-50 -mx-4 mb-8 bg-transparent px-4 sm:-mx-6 sm:px-6',
        'transition-all duration-300 ease-out-expo',
        isStuck ? 'py-3' : 'py-4',
      ].join(' ')}
    >
      {/* Wrapper rola; a lista tem largura de conteúdo e centraliza quando cabe. */}
      <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <ul className="mx-auto flex w-max snap-x gap-2.5">
        {categories.map((cat) => {
          const isActive = activeId === cat.id;

          return (
            <li key={cat.id} className="snap-start">
              <button
                type="button"
                onClick={() => handleScroll(cat.id)}
                aria-current={isActive ? 'true' : undefined}
                className={[
                  // Alvo de toque confortável (>= 44px de altura)
                  'relative min-h-[44px] whitespace-nowrap rounded-full px-4 py-2.5 sm:px-5',
                  'text-[0.8rem] font-black uppercase tracking-wide sm:text-sm sm:tracking-wider',
                  'transition-all duration-300 ease-out-expo tap-scale',
                  'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-red/30',
                  'active:scale-95',
                  // Cada pílula é o próprio "vidro": legível sobre as ondas,
                  // e ganha profundidade extra quando a barra está grudada.
                  isStuck ? 'shadow-float' : 'shadow-sm',
                  isActive
                    ? 'animate-glow-ring border-2 border-brand-red bg-brand-red text-brand-cream'
                    : 'border-2 border-brand-red/50 bg-brand-cream/85 text-brand-red backdrop-blur-md hover:-translate-y-0.5 hover:border-brand-red hover:bg-brand-red hover:text-brand-cream',
                ].join(' ')}
              >
                {cat.label}
              </button>
            </li>
          );
        })}
        </ul>
      </div>
    </nav>
  );
}
