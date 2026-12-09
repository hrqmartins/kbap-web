import { useEffect, useState } from 'react';
import { useAgora } from '../hooks/useAgora';
import { janelaVisivel, useCardapio } from '../lib/cardapio';
import { horaCurta, nomeDia, tempoRestante, textoRestante } from '../lib/formatos';
import BotaoPedir from './BotaoPedir';

/**
 * No celular, depois que o herói sai da tela, o botão de pedido fica preso
 * embaixo, com o prazo das encomendas. Some de novo no rodapé.
 */
export default function BarraPedido() {
  const [visivel, setVisivel] = useState(false);
  const estado = useCardapio();
  const agora = useAgora(30_000);

  useEffect(() => {
    const heroi = document.getElementById('inicio');
    const rodape = document.getElementById('rodape');
    if (!heroi || typeof IntersectionObserver === 'undefined') return;
    let heroiNaTela = true;
    let rodapeNaTela = false;
    const observador = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (e.target === heroi) heroiNaTela = e.isIntersecting;
        else rodapeNaTela = e.isIntersecting;
      }
      setVisivel(!heroiNaTela && !rodapeNaTela);
    });
    observador.observe(heroi);
    if (rodape) observador.observe(rodape);
    return () => observador.disconnect();
  }, []);

  const janela = janelaVisivel(estado, agora);
  const t = tempoRestante(janela?.limite ?? null, agora);
  const aberto = janela !== null && janela.aberto && !t.encerrado;

  return (
    <div
      inert={!visivel}
      className={[
        'fixed inset-x-0 bottom-0 z-40 border-t border-brand-line bg-white/95 px-4 pt-3 backdrop-blur-md md:hidden',
        'pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-10px_30px_-18px_rgba(32,32,32,0.45)]',
        'transition-transform duration-300 ease-out-expo',
        visivel ? 'translate-y-0' : 'translate-y-full',
      ].join(' ')}
    >
      <div className="mx-auto flex max-w-md items-center justify-between gap-3">
        <p className="min-w-0 text-[0.8rem] leading-snug text-brand-dark/80">
          {aberto && janela ? (
            <>
              <span className="block font-bold text-brand-navy">
                Encomendas até {nomeDia(janela.dia_limite)}, {horaCurta(janela.hora_limite)}
              </span>
              <span className="block">{textoRestante(t)}</span>
            </>
          ) : (
            <span className="block font-bold text-brand-navy">O verdadeiro frango frito coreano</span>
          )}
        </p>
        <BotaoPedir tamanho="pequeno" className="shrink-0" />
      </div>
    </div>
  );
}
