import { useReveal } from '../hooks/useReveal';
import { fotoDoSite } from '../lib/cardapio';
import Icone, { type NomeIcone } from './Icone';
import TituloSecao from './TituloSecao';

const SEGREDOS: { icone: NomeIcone; titulo: string; texto: string }[] = [
  { icone: 'folha', titulo: 'Marinada asiática', texto: 'O frango descansa em especiarias asiáticas antes de empanar.' },
  { icone: 'chama', titulo: 'Dupla fritura', texto: 'Duas idas ao óleo para a casca ficar sequinha e crocante.' },
  { icone: 'coxa', titulo: 'Coxa e sobrecoxa', texto: 'Cortes suculentos, empanados no estilo coreano.' },
  { icone: 'molho', titulo: 'Molho gochujang', texto: 'Picante e doce, envolvendo cada pedaço do K-Balde Gochujang.' },
];

/** A crocância: marinada asiática e dupla fritura, com a foto do K-Balde Karaage. */
export default function Crocancia() {
  const foto = fotoDoSite('balde-karaage');
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section id="crocancia" aria-labelledby="titulo-crocancia" className="bg-brand-cream-2 px-4 py-16 sm:px-6 md:py-24">
      <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-brand-navy text-white shadow-float-lg">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-asian-waves bg-[length:150px_150px] opacity-[0.06]" />
        <div className="grid items-center gap-8 p-6 sm:p-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-12 lg:p-14">
          <div
            ref={ref}
            className={`relative mx-auto w-full max-w-[300px] sm:max-w-[380px] md:max-w-[440px] ${isVisible ? 'animate-zoom-in' : 'reveal-hidden'}`}
          >
            <span aria-hidden="true" className="absolute inset-[16%] -z-10 rounded-full bg-brand-red/50 blur-3xl" />
            <img
              src={foto.src}
              srcSet={foto.srcSet}
              sizes="(min-width: 768px) 440px, (min-width: 640px) 380px, 300px"
              width={1200}
              height={1200}
              loading="lazy"
              decoding="async"
              alt="Balde de K-Balde Karaage: pedaços de frango frito coreano dourados e crocantes"
              className="relative w-full drop-shadow-[0_24px_28px_rgba(0,0,0,0.45)]"
            />
          </div>

          <div>
            <TituloSecao id="titulo-crocancia" chapeu="Dupla fritura · estilo coreano" titulo="A arte da crocância" claro alinhamento="esquerda" />
            <p className="mt-6 max-w-xl text-[0.98rem] leading-relaxed text-white/85 sm:text-lg">
              Cada pedaço de coxa e sobrecoxa é marinado em especiarias asiáticas e empanado no estilo
              coreano. Depois vem a dupla fritura: a primeira cozinha por igual, a segunda deixa a casca
              sequinha e crocante.
            </p>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2">
              {SEGREDOS.map((s) => (
                <li key={s.titulo} className="flex gap-3.5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10 text-white">
                    <Icone nome={s.icone} className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="font-marca text-sm font-extrabold uppercase tracking-[0.06em] text-white">{s.titulo}</p>
                    <p className="mt-1 text-sm leading-relaxed text-white/75">{s.texto}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
