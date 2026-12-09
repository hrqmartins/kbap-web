import { useReveal } from '../hooks/useReveal';
import { contatosVisiveis, useCardapio } from '../lib/cardapio';
import Icone from './Icone';
import TituloSecao from './TituloSecao';

/** Instagram e contato: dois cartões grandes, fáceis de tocar no celular. */
export default function Contato() {
  const contatos = contatosVisiveis(useCardapio());
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  const cartao =
    'group relative flex flex-col overflow-hidden rounded-[20px] p-7 shadow-float transition-[transform,box-shadow] duration-300 ease-out-expo hover:-translate-y-1 hover:shadow-float-lg focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-brand-navy sm:p-8';

  return (
    <section
      id="contato"
      aria-labelledby="titulo-contato"
      className="bg-brand-cream bg-asian-waves bg-[length:150px_150px] py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <TituloSecao id="titulo-contato" chapeu="Fale com a gente" titulo="Instagram e contato" />

        <div ref={ref} className={`mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2 ${isVisible ? 'animate-fade-in-up' : 'reveal-hidden'}`}>
          <a href={contatos.instagramUrl} target="_blank" rel="noopener noreferrer" className={`${cartao} isolate bg-brand-navy text-white`}>
            <span aria-hidden="true" className="absolute inset-0 -z-10 bg-asian-waves bg-[length:120px_120px] opacity-[0.06]" />
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10">
              <Icone nome="instagram" className="h-7 w-7" />
            </span>
            <span className="mt-6 text-xs font-bold uppercase tracking-[0.24em] text-white/70">Instagram</span>
            <span className="mt-1 break-all font-marca text-2xl font-black sm:text-[1.7rem]">@{contatos.instagram}</span>
            <span className="mt-2 text-[0.95rem] leading-relaxed text-white/80">Novidades e bastidores do K-BAP.</span>
            <span className="mt-6 inline-flex items-center gap-2 font-marca text-sm font-extrabold uppercase tracking-[0.1em]">
              Seguir no Instagram
              <Icone nome="seta" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
            <span className="sr-only"> (abre em outra aba)</span>
          </a>

          <a
            href={contatos.whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className={`${cartao} border border-brand-line bg-white text-brand-navy`}
          >
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-red/10 text-brand-red">
              <Icone nome="whatsapp" className="h-7 w-7" />
            </span>
            <span className="mt-6 text-xs font-bold uppercase tracking-[0.24em] text-brand-red">WhatsApp</span>
            <span className="mt-1 font-marca text-2xl font-black sm:text-[1.7rem]">{contatos.whatsappVisivel}</span>
            <span className="mt-2 text-[0.95rem] leading-relaxed text-brand-dark/80">Dúvida sobre o pedido ou a entrega? É só chamar.</span>
            <span className="mt-6 inline-flex items-center gap-2 font-marca text-sm font-extrabold uppercase tracking-[0.1em] text-brand-red">
              Chamar no WhatsApp
              <Icone nome="seta" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
            <span className="sr-only"> (abre em outra aba)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
