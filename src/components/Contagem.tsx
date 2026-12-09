import { useEffect } from 'react';
import { useAgora } from '../hooks/useAgora';
import { carregarCardapio, contatosVisiveis, janelaVisivel, useCardapio } from '../lib/cardapio';
import {
  diaEData,
  faixaHorario,
  noDia,
  prazoPorExtenso,
  tempoRestante,
  textoRestante,
} from '../lib/formatos';
import Icone from './Icone';

/**
 * Contagem até o fechamento das encomendas, no herói (sobre o azul-marinho).
 * Data, prazo e horário de entrega vêm do app; se ele não responder, a página
 * usa a agenda de hoje (sexta 19h · sábado das 18h às 19h).
 */
export default function Contagem() {
  const estado = useCardapio();
  const agora = useAgora(1000);
  const janela = janelaVisivel(estado, agora);
  const t = tempoRestante(janela?.limite ?? null, agora);
  const minuto = Math.floor(agora.getTime() / 60_000);
  const contatos = contatosVisiveis(estado);
  const doApp = janela?.origem === 'app';

  // Fechou o lote com a página aberta: busca o próximo (no máximo 1 vez por minuto)
  useEffect(() => {
    if (doApp && t.encerrado) carregarCardapio(true);
  }, [doApp, t.encerrado, minuto]);

  const caixa =
    'rounded-2xl border border-white/15 bg-white/[0.07] p-4 shadow-float backdrop-blur-sm sm:p-5';

  if (!janela) {
    return (
      <div className={caixa} aria-busy="true">
        <p className="text-sm font-medium text-white/75">Conferindo a próxima entrega…</p>
        <div className="mt-3 grid grid-cols-4 gap-2" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="h-[68px] animate-pulse rounded-xl bg-white/10" />
          ))}
        </div>
      </div>
    );
  }

  if (janela.pausado || !janela.data_entrega || !janela.limite || janela.esgotado || t.encerrado) {
    let titulo: string;
    let texto: string;
    let whatsapp = true;
    if (janela.pausado) {
      titulo = 'Encomendas pausadas no momento';
      texto = 'Fale com a gente no WhatsApp para saber quando voltam.';
    } else if (!janela.data_entrega || !janela.limite) {
      titulo = 'Sem data de entrega aberta agora';
      texto = 'Fale com a gente no WhatsApp para saber a próxima.';
    } else if (janela.esgotado) {
      titulo = `Esgotou para ${diaEData(janela.data_entrega)}!`;
      texto = `As encomendas do lote seguinte abrem ${prazoPorExtenso(janela.limite)}.`;
    } else {
      titulo = `Encomendas para ${diaEData(janela.data_entrega)} encerradas`;
      texto = 'O próximo lote abre em instantes.';
      whatsapp = false;
    }
    return (
      <div className={caixa} role="status">
        <p className="font-marca text-base font-extrabold uppercase tracking-[0.06em] text-white sm:text-lg">{titulo}</p>
        <p className="mt-1.5 text-sm leading-relaxed text-white/80">{texto}</p>
        {whatsapp ? (
          <a
            href={contatos.whatsappLink('Olá! Quero saber quando abrem as próximas encomendas do K-BAP.')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
          >
            <Icone nome="whatsapp" className="h-5 w-5" />
            {contatos.whatsappVisivel}
          </a>
        ) : null}
      </div>
    );
  }

  const blocos: [number, string][] = [
    [t.dias, t.dias === 1 ? 'dia' : 'dias'],
    [t.horas, 'horas'],
    [t.minutos, 'min'],
    [t.segundos, 'seg'],
  ];

  return (
    <div className={caixa}>
      <p className="text-sm font-medium text-white/85">
        Encomendas para <strong className="font-bold text-white">{diaEData(janela.data_entrega)}</strong> fecham em
      </p>
      <div
        role="timer"
        aria-live="off"
        aria-label={`As encomendas ${textoRestante(t)}`}
        className="mt-3 grid grid-cols-4 gap-2"
      >
        {blocos.map(([n, rotulo]) => (
          <span
            key={rotulo}
            className="flex flex-col items-center justify-center rounded-xl bg-brand-cream px-1 py-2.5 text-brand-navy shadow-inset-cream"
          >
            <b className="tabular font-marca text-[1.7rem] font-black leading-none sm:text-3xl">
              {String(n).padStart(2, '0')}
            </b>
            <small className="mt-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-brand-navy/70">
              {rotulo}
            </small>
          </span>
        ))}
      </div>
      <p className="mt-3 flex items-center gap-2 text-sm text-white/80">
        <Icone nome="entrega" className="h-5 w-5 shrink-0 text-white/70" />
        <span>
          Entrega {noDia(janela.dia_entrega)} {faixaHorario(janela.entrega_inicio, janela.entrega_fim)}
        </span>
      </p>
    </div>
  );
}
