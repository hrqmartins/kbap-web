import { PEDIR_NO_APP } from '../config/contact';
import { useReveal } from '../hooks/useReveal';
import { fotoDoProduto, useCardapio, type Produto } from '../lib/cardapio';
import { reais } from '../lib/formatos';
import BotaoPedir from './BotaoPedir';
import TituloSecao from './TituloSecao';

/** Quando o app não responde: os baldes de sempre, sem preço (o preço certo aparece no pedido). */
const PRODUTOS_DO_SITE: Produto[] = [
  {
    id: -1,
    nome: 'K-Balde Gochujang',
    descricao: 'Coxa e sobrecoxa empanadas no estilo coreano, com molho picante e doce.',
    destaque: 'Mais pedido',
    foto: null,
    disponivel: true,
    variacoes: [],
    adicionais: [],
  },
  {
    id: -2,
    nome: 'K-Balde Karaage',
    descricao: 'Coxa e sobrecoxa empanadas no estilo coreano, dupla fritura, máxima crocância.',
    destaque: null,
    foto: null,
    disponivel: true,
    variacoes: [],
    adicionais: [],
  },
];

const LARGURA_CARTAO = 'w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] lg:max-w-[372px]';

function CartaoProduto({ produto, ordem, semPreco = false }: { produto: Produto; ordem: number; semPreco?: boolean }) {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const foto = fotoDoProduto(produto);
  const esgotado = !produto.disponivel;
  const adicionais = produto.adicionais.filter((a) => a.disponivel);

  return (
    <article
      ref={ref}
      style={{ animationDelay: isVisible ? `${Math.min(ordem * 90, 360)}ms` : undefined }}
      className={[
        isVisible ? 'animate-fade-in-up' : 'reveal-hidden',
        LARGURA_CARTAO,
        'group flex flex-col overflow-hidden rounded-[20px] border border-brand-line bg-white shadow-cartao',
        'transition-[transform,box-shadow] duration-300 ease-out-expo hover:-translate-y-1 hover:shadow-float',
      ].join(' ')}
    >
      <div className="relative aspect-[5/4] overflow-hidden bg-gradient-to-b from-brand-cream to-brand-cream-2">
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-red/10 blur-3xl transition-colors duration-500 group-hover:bg-brand-red/20"
        />
        {foto ? (
          <img
            src={foto.src}
            srcSet={foto.srcSet}
            sizes="(min-width: 1024px) 372px, (min-width: 640px) 46vw, 92vw"
            width={800}
            height={800}
            loading="lazy"
            decoding="async"
            alt={`Foto do ${produto.nome}`}
            className={`relative h-full w-full object-contain p-4 transition-transform duration-500 ease-out-expo group-hover:scale-105 ${esgotado ? 'opacity-60 grayscale' : ''}`}
          />
        ) : (
          <div className="relative grid h-full place-items-center">
            <img src="/marca/galo.png" alt="" width={113} height={99} loading="lazy" className="w-24 opacity-30" />
          </div>
        )}
        {esgotado ? (
          <span className="absolute left-4 top-4 rounded-full bg-brand-navy px-3 py-1 text-[0.65rem] font-black uppercase tracking-widest text-white shadow-md">
            Esgotado
          </span>
        ) : produto.destaque ? (
          <span className="absolute left-4 top-4 rounded-full bg-brand-red px-3 py-1 text-[0.65rem] font-black uppercase tracking-widest text-white shadow-md">
            {produto.destaque}
          </span>
        ) : null}
      </div>

      <div className="flex grow flex-col gap-4 p-5 sm:p-6">
        <div>
          <h3 className="font-marca text-xl font-black uppercase leading-tight tracking-[0.03em] text-brand-navy">
            {produto.nome}
          </h3>
          {produto.descricao && <p className="mt-2 text-sm leading-relaxed text-brand-dark/75">{produto.descricao}</p>}
        </div>

        {semPreco ? (
          <p className="mt-auto rounded-xl border border-brand-line bg-brand-cream-2 px-4 py-3 text-sm text-brand-dark/75">
            Tamanhos e preços na hora do pedido.
          </p>
        ) : (
          <>
            <ul className="mt-auto divide-y divide-brand-line overflow-hidden rounded-xl border border-brand-line bg-brand-cream-2">
              {produto.variacoes.map((v) => (
                <li key={v.nome} className="flex items-baseline justify-between gap-3 px-4 py-2.5">
                  <span className="text-sm font-bold uppercase tracking-wide text-brand-navy/80">{v.nome}</span>
                  {v.disponivel && !esgotado ? (
                    <span className="tabular font-marca text-lg font-black text-brand-red">{reais(v.preco_centavos)}</span>
                  ) : (
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-dark/60">Esgotado</span>
                  )}
                </li>
              ))}
            </ul>
            {adicionais.length > 0 && (
              <p className="text-xs leading-relaxed text-brand-dark/70">
                <span className="font-bold text-brand-navy">Adicionais: </span>
                {adicionais
                  .map((a) => `${a.nome} (${a.preco_centavos > 0 ? `+ ${reais(a.preco_centavos)}` : 'grátis'})`)
                  .join(' · ')}
              </p>
            )}
          </>
        )}
      </div>
    </article>
  );
}

function CartaoEsqueleto() {
  return (
    <div aria-hidden="true" className={`${LARGURA_CARTAO} overflow-hidden rounded-[20px] border border-brand-line bg-white shadow-cartao`}>
      <div className="aspect-[5/4] animate-pulse bg-brand-cream" />
      <div className="space-y-3 p-6">
        <div className="h-6 w-2/3 animate-pulse rounded bg-brand-line" />
        <div className="h-4 w-full animate-pulse rounded bg-brand-line/70" />
        <div className="h-24 w-full animate-pulse rounded-xl bg-brand-cream-2" />
      </div>
    </div>
  );
}

/** Cardápio com os preços de hoje, direto do banco do app de pedidos. */
export default function Cardapio() {
  const estado = useCardapio();
  const categorias = estado.fase === 'pronto' ? estado.cardapio.categorias : [];
  const variasCategorias = categorias.length > 1;

  return (
    <section
      id="cardapio"
      aria-labelledby="titulo-cardapio"
      aria-busy={estado.fase === 'carregando'}
      className="bg-brand-cream bg-asian-waves bg-[length:150px_150px] py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <TituloSecao
          id="titulo-cardapio"
          chapeu={estado.fase === 'pronto' ? 'Preços desta semana' : 'Nossos baldes'}
          titulo="Cardápio"
        />

        {estado.fase === 'carregando' && (
          <div className="mt-12 flex flex-wrap justify-center gap-6">
            <CartaoEsqueleto />
            <CartaoEsqueleto />
          </div>
        )}

        {estado.fase === 'indisponivel' && (
          <div className="mt-12 flex flex-wrap justify-center gap-6">
            {PRODUTOS_DO_SITE.map((p, i) => (
              <CartaoProduto key={p.id} produto={p} ordem={i} semPreco />
            ))}
          </div>
        )}

        {estado.fase === 'pronto' && categorias.length === 0 && (
          <p className="mx-auto mt-12 max-w-md text-center text-brand-dark/75">
            O cardápio da próxima entrega sai em breve. Acompanhe pelo Instagram!
          </p>
        )}

        {categorias.map((categoria) => (
          <div key={categoria.nome} className="mt-12">
            {variasCategorias && (
              <h3 className="mb-6 flex items-center gap-4 font-marca text-lg font-black uppercase tracking-[0.2em] text-brand-navy">
                <span aria-hidden="true" className="h-px grow bg-brand-red/30" />
                {categoria.nome}
                <span aria-hidden="true" className="h-px grow bg-brand-red/30" />
              </h3>
            )}
            <div className="flex flex-wrap justify-center gap-6">
              {categoria.produtos.map((p, i) => (
                <CartaoProduto key={p.id || p.nome} produto={p} ordem={i} />
              ))}
            </div>
          </div>
        ))}

        <div className="mt-12 flex flex-col items-center gap-3 text-center">
          <BotaoPedir />
          <p className="text-sm text-brand-dark/70">
            {PEDIR_NO_APP
              ? 'Escolha tamanho e molhos e veja o total com a entrega antes de enviar.'
              : 'Peça pelo WhatsApp: a gente confirma os tamanhos e o total.'}
          </p>
        </div>
      </div>
    </section>
  );
}
