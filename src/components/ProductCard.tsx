import { useReveal } from '../hooks/useReveal';

interface ProductCardProps {
  name: string;
  description: string;
  imageUrl: string;
  sizes: { size: string; price: string }[];
  /** Selo opcional no canto da imagem: "Mais pedido", "Novo"... */
  badge?: string;
  /** Índice no grid — usado para escalonar a revelação (stagger). */
  index?: number;
}

export default function ProductCard({
  name,
  description,
  imageUrl,
  sizes,
  badge,
  index = 0,
}: ProductCardProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  // Stagger de 90ms por card, limitado a 360ms para não atrasar o último item.
  const delay = `${Math.min(index * 90, 360)}ms`;

  return (
    <article
      ref={ref}
      style={{ animationDelay: isVisible ? delay : undefined }}
      className={[
        isVisible ? 'animate-fade-in-up' : 'reveal-hidden',
        // Cartão flutuante em vidro sobre as ondas asiáticas
        'group relative flex h-full flex-col overflow-hidden rounded-3xl',
        'border border-white/60 bg-white/70 backdrop-blur-xl',
        'shadow-float ring-1 ring-brand-navy/5',
        // Micro-interação: sobe e ganha profundidade no hover / afunda no toque
        'transition-[transform,box-shadow] duration-300 ease-out-expo',
        'hover:-translate-y-1.5 hover:shadow-float-lg',
        'active:translate-y-0 active:scale-[0.99] tap-scale',
      ].join(' ')}
    >
      {/* Fio de luz no topo do vidro */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent"
      />

      {/* Imagem */}
      <div className="relative flex h-52 w-full shrink-0 items-center justify-center overflow-hidden bg-gradient-to-b from-brand-cream to-brand-cream/70 p-5 sm:h-60">
        {/* Halo quente atrás do produto — dá volume e "fome" */}
        <span
          aria-hidden="true"
          className="absolute h-40 w-40 rounded-full bg-brand-red/10 blur-3xl transition-all duration-500 group-hover:h-48 group-hover:w-48 group-hover:bg-brand-red/20"
        />

        <img
          src={imageUrl}
          alt={`Foto de ${name}`}
          loading="lazy"
          decoding="async"
          className="relative h-full w-full object-contain drop-shadow-[0_12px_18px_rgba(32,32,32,0.28)] transition-transform duration-500 ease-out-expo animate-float-soft group-hover:scale-110"
        />

        {badge && (
          <span className="absolute left-4 top-4 rounded-full bg-brand-red px-3 py-1 text-[0.65rem] font-black uppercase tracking-widest text-brand-cream shadow-md">
            {badge}
          </span>
        )}
      </div>

      {/* Conteúdo */}
      <div className="flex flex-grow flex-col gap-5 p-5 sm:p-6">
        <div className="text-center">
          <h3 className="text-xl font-black uppercase italic leading-tight tracking-tight text-brand-navy sm:text-2xl">
            {name}
          </h3>
          <span
            aria-hidden="true"
            className="mx-auto mt-3 block h-0.5 w-10 rounded-full bg-brand-red/60 transition-all duration-300 group-hover:w-16 group-hover:bg-brand-red"
          />
          <p className="mt-3 text-sm leading-relaxed text-brand-dark/80">
            {description}
          </p>
        </div>

        {/* Tabela de preços — a informação mais escaneável do card */}
        <div className="mt-auto overflow-hidden rounded-2xl border border-brand-navy/10 bg-brand-cream/90 shadow-inset-cream">
          <p className="border-b border-brand-navy/10 bg-brand-navy/5 px-4 py-2 text-center text-[0.65rem] font-bold uppercase tracking-[0.18em] text-brand-navy/70">
            Escolha o tamanho
          </p>

          <ul className="divide-y divide-brand-navy/10">
            {sizes.map((item) => (
              <li
                key={item.size}
                className="flex items-baseline justify-between gap-3 px-4 py-3 transition-colors duration-200 hover:bg-brand-red/5"
              >
                <span className="text-sm font-bold uppercase tracking-wide text-brand-navy/80">
                  {item.size}
                </span>

                <span className="flex items-baseline gap-1 text-brand-red">
                  <span className="text-xs font-semibold opacity-70">R$</span>
                  <span className="tabular text-lg font-black leading-none sm:text-xl">
                    {item.price}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
