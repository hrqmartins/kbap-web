import { LINK_PEDIR, PEDIR_NO_APP } from '../config/contact';
import { contatosVisiveis, useCardapio } from '../lib/cardapio';
import Icone from './Icone';

interface Props {
  tamanho?: 'grande' | 'pequeno';
  /** Botão sobre o azul-marinho (contorno de foco claro). */
  sobreEscuro?: boolean;
  /** Pulso e brilho de conversão (só no herói). */
  chamativo?: boolean;
  className?: string;
}

/**
 * "Fazer meu pedido": leva ao pedido online do app. Quando o app diz que as
 * encomendas estão fechadas (pausa, esgotou ou sem data), vira "Falar no WhatsApp".
 */
export default function BotaoPedir({ tamanho = 'grande', sobreEscuro = false, chamativo = false, className = '' }: Props) {
  const estado = useCardapio();
  const contatos = contatosVisiveis(estado);
  const fechado = estado.fase === 'pronto' && !estado.cardapio.janela.aberto;

  const href = fechado
    ? contatos.whatsappLink('Olá! Quero saber quando abrem as próximas encomendas do K-BAP.')
    : PEDIR_NO_APP
      ? LINK_PEDIR
      : contatos.whatsappLink();
  const externo = fechado || !PEDIR_NO_APP;
  const rotulo = fechado ? 'Falar no WhatsApp' : 'Fazer meu pedido';

  return (
    <a
      href={href}
      {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={[
        'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full',
        'bg-brand-red font-marca font-extrabold uppercase text-white',
        'border border-white/15 shadow-float',
        'transition-[transform,background-color,box-shadow] duration-300 ease-out-expo',
        'hover:-translate-y-0.5 hover:bg-brand-red-dark hover:shadow-float-lg',
        'active:translate-y-0 active:scale-[0.98] tap-scale',
        'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px]',
        sobreEscuro ? 'focus-visible:outline-white' : 'focus-visible:outline-brand-navy',
        tamanho === 'grande'
          ? 'min-h-[56px] px-7 py-4 text-[0.95rem] tracking-[0.08em] sm:px-8 sm:text-base'
          : 'min-h-[44px] px-4 py-2.5 text-[0.8rem] tracking-[0.06em] sm:px-5',
        chamativo ? 'animate-cta-heartbeat' : '',
        className,
      ].join(' ')}
    >
      {chamativo && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 bg-white/20 blur-md animate-sheen"
        />
      )}
      {fechado && <Icone nome="whatsapp" className="relative h-5 w-5 shrink-0" />}
      <span className="relative">{rotulo}</span>
      {!fechado && (
        <Icone
          nome="seta"
          className={`relative shrink-0 transition-transform duration-300 group-hover:translate-x-1 ${tamanho === 'grande' ? 'h-5 w-5' : 'h-4 w-4'}`}
        />
      )}
      {externo && <span className="sr-only"> (abre em outra aba)</span>}
    </a>
  );
}
