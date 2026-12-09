import { agendaVisivel, fotoDoSite, useCardapio } from '../lib/cardapio';
import { noDia } from '../lib/formatos';
import BotaoPedir from './BotaoPedir';
import Contagem from './Contagem';
import Icone from './Icone';

/** Herói: a foto do balde, a promessa, o botão de pedido e a contagem até o fechamento. */
export default function Heroi() {
  const agenda = agendaVisivel(useCardapio());
  const foto = fotoDoSite('balde-gochujang');

  return (
    <section
      id="inicio"
      aria-labelledby="titulo-heroi"
      className="relative isolate overflow-hidden bg-brand-navy text-white"
    >
      {/* Estampa de ondas bem de leve, para não brigar com o texto */}
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-asian-waves bg-[length:150px_150px] opacity-[0.06]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-20 h-48 bg-gradient-to-t from-brand-navy-dark to-transparent" />

      <div className="mx-auto grid max-w-6xl gap-x-12 gap-y-7 px-4 pb-14 pt-6 sm:px-6 md:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] md:pb-20 md:pt-14 lg:gap-x-16">
        {/* Foto (no celular vem primeiro, menor) */}
        <div className="relative mx-auto w-full max-w-[250px] animate-zoom-in sm:max-w-[340px] md:col-start-2 md:row-span-2 md:row-start-1 md:max-w-[480px] md:self-center">
          <span aria-hidden="true" className="absolute inset-[14%] -z-10 rounded-full bg-brand-red/60 blur-3xl" />
          <img
            src={foto.src}
            srcSet={foto.srcSet}
            sizes="(min-width: 768px) 480px, (min-width: 640px) 340px, 250px"
            width={1200}
            height={1200}
            alt="Balde de K-Balde Gochujang: frango frito coreano crocante coberto com molho gochujang e cebolinha"
            fetchPriority="high"
            decoding="async"
            className="relative w-full animate-float-soft drop-shadow-[0_26px_30px_rgba(0,0,0,0.45)]"
          />
          <span
            aria-hidden="true"
            className="absolute -left-2 top-[6%] grid h-[76px] w-[76px] origin-center animate-balanco place-items-center rounded-full border-2 border-dashed border-brand-red/45 bg-brand-cream text-center font-marca text-[0.62rem] font-black uppercase leading-tight tracking-[0.08em] text-brand-red shadow-float sm:h-24 sm:w-24 sm:text-[0.72rem] md:-left-4"
          >
            Dupla
            <br />
            fritura
          </span>
        </div>

        {/* Promessa e botão */}
        <div className="animate-fade-in-up md:col-start-1 md:row-start-1 md:self-end">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-white/90">
            <Icone nome="pin" className="h-4 w-4 text-white/80" />
            Freguesia do Ó · São Paulo
          </p>

          <h1
            id="titulo-heroi"
            className="mt-4 font-marca text-[2.1rem] font-black uppercase leading-[1.04] tracking-[0.03em] sm:text-5xl lg:text-[3.55rem]"
          >
            O verdadeiro{' '}
            <span className="relative inline-block whitespace-nowrap">
              frango frito
              <span aria-hidden="true" className="absolute -bottom-1 left-0 h-[0.16em] w-full rounded-full bg-brand-red" />
            </span>{' '}
            coreano
          </h1>

          <p className="mt-5 max-w-xl text-[0.98rem] leading-relaxed text-white/85 sm:text-lg">
            Coxa e sobrecoxa marinadas em especiarias asiáticas, empanadas no estilo coreano e com
            dupla fritura. Só por encomenda, com entrega {noDia(agenda.dia_entrega)}.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <BotaoPedir chamativo sobreEscuro />
            <a
              href="#cardapio"
              className="inline-flex min-h-[44px] items-center gap-2 font-marca text-sm font-extrabold uppercase tracking-[0.1em] text-white underline decoration-white/35 decoration-2 underline-offset-[6px] transition-colors hover:decoration-white focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Ver cardápio
            </a>
          </div>
        </div>

        {/* Contagem até o fechamento das encomendas */}
        <div className="animate-fade-in-up [animation-delay:120ms] md:col-start-1 md:row-start-2 md:self-start">
          <Contagem />
        </div>
      </div>
    </section>
  );
}
