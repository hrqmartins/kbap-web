import { useReveal } from '../hooks/useReveal';
import { agendaVisivel, contatosVisiveis, useCardapio } from '../lib/cardapio';
import { faixaHorario, noDia, reais } from '../lib/formatos';
import Icone, { type NomeIcone } from './Icone';
import TituloSecao from './TituloSecao';

function Item({ icone, titulo, texto }: { icone: NomeIcone; titulo: string; texto: string }) {
  return (
    <li className="flex gap-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-red/10 text-brand-red">
        <Icone nome={icone} className="h-6 w-6" />
      </span>
      <div>
        <p className="font-marca text-sm font-extrabold uppercase tracking-[0.06em] text-brand-navy">{titulo}</p>
        <p className="mt-0.5 text-[0.95rem] text-brand-dark/80">{texto}</p>
      </div>
    </li>
  );
}

/** Ilustração (não é um mapa de verdade): círculos da região e o galo no alfinete. */
function MapaIlustrado({ area }: { area: string }) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`relative isolate mx-auto aspect-square w-full max-w-[420px] overflow-hidden rounded-[28px] bg-brand-navy shadow-float-lg ${isVisible ? 'animate-zoom-in' : 'reveal-hidden'}`}
    >
      <div className="absolute inset-0 -z-10 bg-asian-waves bg-[length:120px_120px] opacity-[0.07]" />
      {[92, 72, 52, 32].map((tamanho) => (
        <span
          key={tamanho}
          style={{ width: `${tamanho}%`, height: `${tamanho}%` }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-white/15"
        />
      ))}
      <span className="absolute left-1/2 top-1/2 h-[34%] w-[34%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-red/35 blur-2xl" />
      <div className="absolute left-1/2 top-1/2 w-[30%] -translate-x-1/2 -translate-y-[88%] animate-float-soft">
        <svg viewBox="0 0 96 120" className="w-full drop-shadow-[0_14px_16px_rgba(0,0,0,0.4)]">
          <path
            d="M48 4C24.8 4 6 22.8 6 46c0 31.5 42 70 42 70s42-38.5 42-70C90 22.8 71.2 4 48 4z"
            fill="#A41A16"
            stroke="#FDF5E7"
            strokeWidth="4"
          />
          <circle cx="48" cy="46" r="29" fill="#FDF5E7" />
        </svg>
        <img
          src="/marca/galo.png"
          alt=""
          width={113}
          height={99}
          loading="lazy"
          className="absolute left-1/2 top-[38%] w-[58%] -translate-x-1/2 -translate-y-1/2"
        />
      </div>
      <span className="absolute inset-x-0 bottom-[14%] mx-auto w-fit max-w-[84%] rounded-full bg-brand-cream px-4 py-2 text-center font-marca text-[0.8rem] font-extrabold uppercase leading-tight tracking-[0.08em] text-brand-navy shadow-float">
        {area}
      </span>
    </div>
  );
}

/** Área de entrega, taxa, horário e retirada, como estão configurados no app. */
export default function AreaEntrega() {
  const estado = useCardapio();
  const agenda = agendaVisivel(estado);
  const contatos = contatosVisiveis(estado);
  const c = estado.fase === 'pronto' ? estado.cardapio : null;
  const area = c?.loja.area_entrega ?? 'Freguesia do Ó e região';

  return (
    <section id="entrega" aria-labelledby="titulo-entrega" className="bg-brand-cream-2 py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 md:grid-cols-2">
        <div>
          <TituloSecao id="titulo-entrega" chapeu="Onde entregamos" titulo="Área de entrega" alinhamento="esquerda" />
          <p className="mt-6 font-marca text-2xl font-extrabold leading-snug text-brand-navy sm:text-[1.7rem]">{area}</p>
          <ul className="mt-7 space-y-5">
            <Item
              icone="calendario"
              titulo={`Entrega ${noDia(agenda.dia_entrega)}`}
              texto={`${faixaHorario(agenda.entrega_inicio, agenda.entrega_fim)}, no endereço que você informar no pedido.`.replace(/^d/, 'D')}
            />
            {c && (
              <Item
                icone="entrega"
                titulo="Taxa de entrega"
                texto={c.entrega.taxa_centavos > 0 ? `${reais(c.entrega.taxa_centavos)}, já somada ao total do pedido.` : 'Grátis.'}
              />
            )}
            {c?.entrega.retirada && (
              <Item
                icone="loja"
                titulo="Retirada"
                texto={c.entrega.endereco_retirada ? `Sem taxa, em ${c.entrega.endereco_retirada}.` : 'Sem taxa. Combine pelo WhatsApp.'}
              />
            )}
          </ul>
          <p className="mt-8 text-[0.95rem] text-brand-dark/80">
            Não sabe se chegamos até você?{' '}
            <a
              href={contatos.whatsappLink('Olá! Vocês entregam no meu endereço?')}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-brand-red underline decoration-brand-red/40 underline-offset-4 hover:decoration-brand-red"
            >
              Pergunte no WhatsApp
            </a>
            .
          </p>
        </div>
        <MapaIlustrado area={area} />
      </div>
    </section>
  );
}
