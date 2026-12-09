import { useEffect, useState } from 'react';
import BotaoPedir from './BotaoPedir';

const SECOES = [
  { id: 'como-funciona', rotulo: 'Como funciona' },
  { id: 'crocancia', rotulo: 'A crocância' },
  { id: 'cardapio', rotulo: 'Cardápio' },
  { id: 'entrega', rotulo: 'Entrega' },
  { id: 'contato', rotulo: 'Contato' },
];

/** Barra do topo, sempre à mão: logo, atalhos para as seções e o botão de pedido. */
export default function Cabecalho() {
  const [rolou, setRolou] = useState(() => typeof window !== 'undefined' && window.scrollY > 8);

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 8);
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);

  return (
    <header
      className={[
        'sticky top-0 z-40 border-b bg-brand-cream/90 backdrop-blur-md transition-shadow duration-300',
        rolou ? 'border-brand-line shadow-[0_8px_24px_-16px_rgba(32,32,32,0.35)]' : 'border-transparent',
      ].join(' ')}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#inicio"
          className="flex shrink-0 items-center rounded-lg focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-brand-navy"
        >
          <img src="/marca/logo.png" alt="K-BAP Korean Fried Chicken, ir para o início" width={188} height={158} className="h-12 w-auto" />
        </a>

        <nav aria-label="Seções da página" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {SECOES.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="rounded-full px-3 py-2 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-navy/5 hover:text-brand-red focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-navy"
                >
                  {s.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* No celular o herói e a barra de baixo já trazem o botão */}
        <div className="hidden sm:block">
          <BotaoPedir tamanho="pequeno" />
        </div>
      </div>
    </header>
  );
}
