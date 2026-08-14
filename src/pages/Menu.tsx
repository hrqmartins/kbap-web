import Header from '../components/Header';
import CategoryNav from '../components/CategoryNav';
import ProductCard from '../components/ProductCard';
import { useReveal } from '../hooks/useReveal';
import { whatsappLink } from '../config/contact';

import fotoGochujang from '../assets/Balde-Gochujang.png';
import fotoKaraage from '../assets/Balde-Karaage.png';

const mockProducts = {
  frangos: [
    {
      id: 1,
      name: 'K-Balde Gochujang',
      description:
        'Pedaços de coxa e sobrecoxa, empanados no estilo coreano e besuntados no delicioso molho picante e doce.',
      imageUrl: fotoGochujang,
      badge: 'Mais pedido',
      sizes: [
        { size: '300g', price: '33,90' },
        { size: '500g', price: '55,90' },
        { size: '700g', price: '75,90' },
      ],
    },
    {
      id: 2,
      name: 'K-Balde Karaage',
      description:
        'Pedaços de coxa e sobrecoxa, empanados no estilo coreano para a máxima crocância.',
      imageUrl: fotoKaraage,
      sizes: [
        { size: '300g', price: '33,90' },
        { size: '500g', price: '55,90' },
        { size: '700g', price: '75,90' },
      ],
    },
  ],
};

const WHATSAPP_LINK = whatsappLink();

/** Cabeçalho de seção com filetes laterais, revelado na rolagem. */
function SectionTitle({ children }: { children: React.ReactNode }) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`mb-8 flex items-center gap-4 md:mb-12 ${
        isVisible ? 'animate-fade-in-up' : 'reveal-hidden'
      }`}
    >
      <span className="h-px flex-grow bg-gradient-to-r from-transparent to-brand-red/40" />
      <h2 className="text-2xl font-black uppercase tracking-[0.2em] text-brand-navy drop-shadow-sm md:text-3xl">
        {children}
      </h2>
      <span className="h-px flex-grow bg-gradient-to-l from-transparent to-brand-red/40" />
    </div>
  );
}

export default function Menu() {
  const { ref: storyRef, isVisible: storyVisible } = useReveal<HTMLElement>();
  const { ref: ctaRef, isVisible: ctaVisible } = useReveal<HTMLDivElement>();

  return (
    <div className="relative flex w-full flex-col">
      <Header />
      <CategoryNav />

      {/* ── Storytelling ───────────────────────────────────────────── */}
      <section
        ref={storyRef}
        className={`mx-auto mb-16 mt-6 w-full max-w-2xl px-1 text-center md:mb-24 ${
          storyVisible ? 'animate-fade-in-up' : 'reveal-hidden'
        }`}
      >
        <p className="mb-3 text-[0.7rem] font-bold uppercase tracking-[0.35em] text-brand-red/70">
          Dupla fritura · Estilo Coreano
        </p>

        <h2 className="mb-6 text-2xl font-black uppercase italic leading-[1.1] tracking-tight text-brand-red drop-shadow-sm md:text-4xl">
          A Arte da
          <br className="sm:hidden" />{' '}
          <span className="text-brand-navy">Crocância Perfeita</span>
        </h2>

        <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-white/65 p-6 shadow-float backdrop-blur-xl md:p-9">
          {/* Fio de luz superior do painel de vidro */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent"
          />

          <p className="text-[0.95rem] font-medium leading-[1.75] text-brand-dark/90 md:text-lg md:leading-[1.8]">
            O verdadeiro segredo do K-BAP reside no nosso{' '}
            <strong className="font-black text-brand-navy underline decoration-brand-red/40 decoration-2 underline-offset-4">
              Karaage
            </strong>
            . Cada pedaço de frango é meticulosamente marinado em especiarias
            asiáticas, empanado com nossa técnica exclusiva de dupla fritura e
            servido estalando de tão crocante. Uma explosão de umami e
            suculência que você nunca experimentou igual.
          </p>
        </div>
      </section>

      {/* ── Frangos ────────────────────────────────────────────────── */}
      <section
        id="frangos"
        className="mb-16 scroll-mt-28 px-1 md:mb-24"
      >
        <SectionTitle>Frangos</SectionTitle>

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-7 sm:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {mockProducts.frangos.map((produto, i) => (
            <ProductCard key={produto.id} index={i} {...produto} />
          ))}
        </div>
      </section>

      {/* ── CTA WhatsApp ───────────────────────────────────────────── */}
      <div
        ref={ctaRef}
        className={`mb-20 flex justify-center px-1 md:mb-24 ${
          ctaVisible ? 'animate-fade-in-up' : 'reveal-hidden'
        }`}
      >
        <div className="w-full max-w-md text-center">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className={[
              'group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-full',
              'bg-gradient-to-br from-brand-red via-brand-red to-[#7d130f]',
              'px-8 py-5 text-base font-black uppercase tracking-wide text-brand-cream sm:text-lg',
              'border border-white/20 shadow-float-lg',
              // Pulso de conversão a cada 5s + resposta imediata ao toque
              'animate-cta-heartbeat',
              'transition-transform duration-300 ease-out-expo',
              'hover:-translate-y-1 active:translate-y-0 active:scale-[0.97] tap-scale',
              'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-navy/40',
            ].join(' ')}
          >
            {/* Varredura de brilho */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 bg-white/25 blur-md animate-sheen"
            />

            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-6 w-6 shrink-0 drop-shadow"
            >
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.25 8.23Zm4.52-6.17c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.8-.79.97-.14.16-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.49-.4-.42-.56-.43h-.47c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.02 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.11-.22-.17-.47-.29Z" />
            </svg>

            <span className="relative">Fazer meu pedido no WhatsApp</span>
          </a>

          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-brand-navy/70 drop-shadow-sm">
            Resposta rápida · Freguesia do Ó e região
          </p>
        </div>
      </div>
    </div>
  );
}
