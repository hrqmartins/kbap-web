import { useReveal } from '../hooks/useReveal';
import { agendaVisivel, useCardapio, type Cardapio } from '../lib/cardapio';
import { faixaHorario, horaCurta, listaOu, noDia, nomeDia } from '../lib/formatos';
import Icone, { type NomeIcone } from './Icone';
import TituloSecao from './TituloSecao';

/** 'Pague com Pix ou com dinheiro ou cartão na entrega.' conforme as formas aceitas no app. */
function textoPagamento(pagamento: Cardapio['pagamento']): string {
  const p = pagamento ?? { pix: true, dinheiro: true, cartao: true };
  const naEntrega = [p.dinheiro ? 'dinheiro' : '', p.cartao ? 'cartão' : ''].filter(Boolean);
  if (p.pix && naEntrega.length) return `Pague com Pix ou com ${listaOu(naEntrega)} na entrega.`;
  if (p.pix) return 'Pague com Pix.';
  if (naEntrega.length) return `Pague com ${listaOu(naEntrega)} na entrega.`;
  return '';
}

function Passo({ numero, icone, titulo, texto }: { numero: number; icone: NomeIcone; titulo: string; texto: string }) {
  const { ref, isVisible } = useReveal<HTMLLIElement>();
  return (
    <li
      ref={ref}
      style={{ animationDelay: isVisible ? `${(numero - 1) * 110}ms` : undefined }}
      className={`${isVisible ? 'animate-fade-in-up' : 'reveal-hidden'} relative rounded-[14px] border border-brand-line bg-white p-6 pt-8 shadow-cartao`}
    >
      <span className="absolute -top-4 left-6 grid h-9 w-9 place-items-center rounded-full bg-brand-red font-marca text-sm font-black text-white shadow-float">
        {numero}
      </span>
      <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-navy/[0.07] text-brand-navy">
        <Icone nome={icone} className="h-7 w-7" />
      </span>
      <h3 className="mt-4 font-marca text-lg font-extrabold uppercase leading-snug tracking-[0.04em] text-brand-navy">
        {titulo}
      </h3>
      <p className="mt-2 text-[0.95rem] leading-relaxed text-brand-dark/80">{texto}</p>
    </li>
  );
}

/** Como funciona: encomende até sexta, receba no sábado (dias e horários vêm do app). */
export default function ComoFunciona() {
  const estado = useCardapio();
  const agenda = agendaVisivel(estado);
  const c = estado.fase === 'pronto' ? estado.cardapio : null;
  const area = c?.loja.area_entrega ?? 'Freguesia do Ó e região';
  const retirada = c?.entrega.retirada ? ' Se preferir, retire com a gente.' : '';

  const passos: { icone: NomeIcone; titulo: string; texto: string }[] = [
    {
      icone: 'balde',
      titulo: 'Escolha seu balde',
      texto: 'Sabor, tamanho e molhos no pedido online, sem cadastro. O total aparece na hora.',
    },
    {
      icone: 'relogio',
      titulo: `Encomende até ${nomeDia(agenda.dia_limite)}, ${horaCurta(agenda.hora_limite)}`,
      texto: `${textoPagamento(c?.pagamento ?? null)} A confirmação chega pelo WhatsApp.`.trim(),
    },
    {
      icone: 'entrega',
      titulo: `Receba ${noDia(agenda.dia_entrega)}`,
      texto: `Entrega ${faixaHorario(agenda.entrega_inicio, agenda.entrega_fim)}. Atendemos: ${area}.${retirada}`,
    },
  ];

  return (
    <section
      id="como-funciona"
      aria-labelledby="titulo-como-funciona"
      className="bg-brand-cream bg-asian-waves bg-[length:150px_150px] py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <TituloSecao id="titulo-como-funciona" chapeu="Só por encomenda" titulo="Como funciona" />
        <ol className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
          {passos.map((p, i) => (
            <Passo key={p.icone} numero={i + 1} {...p} />
          ))}
        </ol>
      </div>
    </section>
  );
}
