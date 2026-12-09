import { agendaVisivel, useCardapio } from '../lib/cardapio';
import { aosDias } from '../lib/formatos';

/** Faixa vermelha com as frases da marca, rolando devagar (para quem não pediu menos movimento). */
export default function FaixaMarca() {
  const estado = useCardapio();
  const agenda = agendaVisivel(estado);
  const area = estado.fase === 'pronto' ? estado.cardapio.loja.area_entrega : 'Freguesia do Ó e região';
  const frases = [
    'Somente por encomenda',
    `Entregas ${aosDias(agenda.dia_entrega)}`,
    'Dupla fritura',
    'Marinada asiática',
    area,
  ];
  // Duas voltas das frases em cada metade: a faixa cobre telas largas sem buraco
  const volta = [...frases, ...frases];

  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-white/10 bg-brand-red py-3 text-white">
      <div className="flex w-max animate-faixa font-marca text-[0.78rem] font-extrabold uppercase tracking-[0.22em]">
        {[0, 1].map((metade) => (
          <ul key={metade} className="flex shrink-0 items-center">
            {volta.map((frase, i) => (
              <li key={`${metade}-${i}`} className="flex items-center gap-6 whitespace-nowrap pr-6">
                <span>{frase}</span>
                <span className="text-white/55">✦</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
