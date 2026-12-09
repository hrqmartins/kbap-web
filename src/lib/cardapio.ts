import { useSyncExternalStore } from 'react';
import {
  API_CARDAPIO,
  INSTAGRAM_HANDLE,
  WHATSAPP_NUMBER,
} from '../config/contact';
import { AGENDA_PADRAO, proximaEntregaLocal, telefoneVisivel, type Agenda } from './formatos';

/*
 * Cardápio, preços e janela de encomendas vêm do app de pedidos
 * (GET <VITE_PEDIDOS_URL>/api/publico/cardapio), que lê o banco. Assim a página
 * nunca mostra preço desatualizado: se o app não responder, o cardápio aparece
 * sem preços e o botão leva para o pedido, onde o preço é sempre o do dia.
 */

export interface Variacao {
  nome: string;
  peso_gramas: number | null;
  preco_centavos: number;
  disponivel: boolean;
}

export interface Adicional {
  nome: string;
  preco_centavos: number;
  disponivel: boolean;
}

export interface Produto {
  id: number;
  nome: string;
  descricao: string | null;
  destaque: string | null;
  foto: string | null;
  disponivel: boolean;
  variacoes: Variacao[];
  adicionais: Adicional[];
}

export interface Categoria {
  nome: string;
  produtos: Produto[];
}

export interface Janela {
  /** Dá para encomendar agora pelo site (não pausado, com data e com vaga). */
  aberto: boolean;
  pausado: boolean;
  esgotado: boolean;
  data_entrega: string | null;
  limite: string | null;
  dia_limite: number;
  hora_limite: string;
  dia_entrega: number;
  entrega_inicio: string;
  entrega_fim: string;
}

export interface Cardapio {
  loja: { nome: string; whatsapp: string; instagram: string | null; area_entrega: string };
  janela: Janela;
  entrega: { taxa_centavos: number; retirada: boolean; endereco_retirada: string | null };
  pagamento: { pix: boolean; dinheiro: boolean; cartao: boolean } | null;
  categorias: Categoria[];
}

// ---------------------------------------------------------------------------
// Leitura defensiva da resposta (nada que venha de fora entra sem conferir)
// ---------------------------------------------------------------------------

type Obj = Record<string, unknown>;
const eObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const texto = (v: unknown, padrao = ''): string => (typeof v === 'string' ? v : padrao);
const textoOuNulo = (v: unknown): string | null => (typeof v === 'string' && v.trim() ? v.trim() : null);
const inteiro = (v: unknown, padrao: number): number => (typeof v === 'number' && Number.isInteger(v) ? v : padrao);
const sim = (v: unknown, padrao = false): boolean => (typeof v === 'boolean' ? v : padrao);
const lista = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const hora = (v: unknown, padrao: string): string => (typeof v === 'string' && /^\d{2}:\d{2}/.test(v) ? v.slice(0, 5) : padrao);
const data = (v: unknown): string | null => (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null);
const diaSemana = (v: unknown, padrao: number): number => {
  const n = inteiro(v, padrao);
  return n >= 0 && n <= 6 ? n : padrao;
};

/** Só fotos servidas por https (o Storage do Supabase). */
function fotoSegura(v: unknown): string | null {
  if (typeof v !== 'string') return null;
  try {
    const url = new URL(v);
    return url.protocol === 'https:' ? url.href : null;
  } catch {
    return null;
  }
}

function lerProduto(v: unknown): Produto | null {
  if (!eObj(v)) return null;
  const nome = textoOuNulo(v.nome);
  if (!nome) return null;
  const variacoes = lista(v.variacoes)
    .filter(eObj)
    .map((x) => ({
      nome: texto(x.nome),
      peso_gramas: typeof x.peso_gramas === 'number' ? x.peso_gramas : null,
      preco_centavos: inteiro(x.preco_centavos, -1),
      disponivel: sim(x.disponivel, true),
    }))
    .filter((x) => x.nome && x.preco_centavos >= 0);
  const adicionais = lista(v.adicionais)
    .filter(eObj)
    .map((x) => ({ nome: texto(x.nome), preco_centavos: inteiro(x.preco_centavos, -1), disponivel: sim(x.disponivel, true) }))
    .filter((x) => x.nome && x.preco_centavos >= 0);
  return {
    id: inteiro(v.id, 0),
    nome,
    descricao: textoOuNulo(v.descricao),
    destaque: textoOuNulo(v.destaque),
    foto: fotoSegura(v.foto),
    disponivel: sim(v.disponivel, true),
    variacoes,
    adicionais,
  };
}

export function lerCardapio(json: unknown): Cardapio | null {
  if (!eObj(json) || !eObj(json.janela) || !Array.isArray(json.categorias)) return null;
  const j = json.janela;
  const loja = eObj(json.loja) ? json.loja : {};
  const entrega = eObj(json.entrega) ? json.entrega : {};
  const pagamento = eObj(json.pagamento) ? json.pagamento : null;
  const whatsapp = texto(loja.whatsapp).replace(/\D/g, '');
  const instagram = texto(loja.instagram).replace(/^@/, '').trim();

  return {
    loja: {
      nome: texto(loja.nome, 'K-BAP'),
      whatsapp: /^\d{10,13}$/.test(whatsapp) ? whatsapp : WHATSAPP_NUMBER,
      instagram: /^[A-Za-z0-9._]{1,30}$/.test(instagram) ? instagram : null,
      area_entrega: textoOuNulo(loja.area_entrega) ?? 'Freguesia do Ó e região',
    },
    janela: {
      aberto: sim(j.aberto),
      pausado: sim(j.pausado),
      esgotado: sim(j.esgotado),
      data_entrega: data(j.data_entrega),
      limite: typeof j.limite === 'string' && !Number.isNaN(new Date(j.limite).getTime()) ? j.limite : null,
      dia_limite: diaSemana(j.dia_limite, AGENDA_PADRAO.dia_limite),
      hora_limite: hora(j.hora_limite, AGENDA_PADRAO.hora_limite),
      dia_entrega: diaSemana(j.dia_entrega, AGENDA_PADRAO.dia_entrega),
      entrega_inicio: hora(j.entrega_inicio, AGENDA_PADRAO.entrega_inicio),
      entrega_fim: hora(j.entrega_fim, AGENDA_PADRAO.entrega_fim),
    },
    entrega: {
      taxa_centavos: Math.max(inteiro(entrega.taxa_centavos, 0), 0),
      retirada: sim(entrega.retirada),
      endereco_retirada: sim(entrega.retirada) ? textoOuNulo(entrega.endereco_retirada) : null,
    },
    pagamento: pagamento
      ? { pix: sim(pagamento.pix), dinheiro: sim(pagamento.dinheiro), cartao: sim(pagamento.cartao) }
      : null,
    categorias: json.categorias
      .filter(eObj)
      .map((c) => ({
        nome: texto(c.nome),
        produtos: lista(c.produtos).map(lerProduto).filter((p): p is Produto => p !== null && p.variacoes.length > 0),
      }))
      .filter((c) => c.nome && c.produtos.length > 0),
  };
}

// ---------------------------------------------------------------------------
// Uma busca só para a página inteira (herói, cardápio, entrega e rodapé)
// ---------------------------------------------------------------------------

export type EstadoCardapio =
  | { fase: 'carregando' }
  | { fase: 'pronto'; cardapio: Cardapio }
  | { fase: 'indisponivel' };

let estado: EstadoCardapio = API_CARDAPIO ? { fase: 'carregando' } : { fase: 'indisponivel' };
const ouvintes = new Set<() => void>();
let buscando = false;
let ultimaBusca = 0;

function definir(novo: EstadoCardapio): void {
  estado = novo;
  ouvintes.forEach((avisar) => avisar());
}

/**
 * Busca o cardápio no app. Chamada no início (main.tsx) e de novo, no máximo
 * uma vez por minuto, quando a contagem chega a zero (para mostrar o próximo lote).
 */
export function carregarCardapio(forcar = false): void {
  if (!API_CARDAPIO || buscando) return;
  if (!forcar && estado.fase !== 'carregando') return;
  if (forcar && Date.now() - ultimaBusca < 60_000) return;
  buscando = true;
  ultimaBusca = Date.now();

  const controle = new AbortController();
  const tempo = window.setTimeout(() => controle.abort(), 8000);
  fetch(API_CARDAPIO, {
    signal: controle.signal,
    headers: { Accept: 'application/json' },
    credentials: 'omit',
    cache: forcar ? 'no-store' : 'default',
  })
    .then((r) => (r.ok ? r.json() : null))
    .then((json: unknown) => {
      const cardapio = json ? lerCardapio(json) : null;
      if (cardapio) definir({ fase: 'pronto', cardapio });
      else if (estado.fase !== 'pronto') definir({ fase: 'indisponivel' });
    })
    .catch(() => {
      if (estado.fase !== 'pronto') definir({ fase: 'indisponivel' });
    })
    .finally(() => {
      window.clearTimeout(tempo);
      buscando = false;
    });
}

function assinar(avisar: () => void): () => void {
  ouvintes.add(avisar);
  return () => {
    ouvintes.delete(avisar);
  };
}

const lerEstado = (): EstadoCardapio => estado;

export function useCardapio(): EstadoCardapio {
  return useSyncExternalStore(assinar, lerEstado, lerEstado);
}

// ---------------------------------------------------------------------------
// O que a página mostra a partir do estado
// ---------------------------------------------------------------------------

export interface JanelaVisivel extends Janela {
  /** 'app' = veio do banco · 'local' = calculada no aparelho (app fora do ar) */
  origem: 'app' | 'local';
}

/** Janela de encomendas para a contagem. null enquanto carrega. */
export function janelaVisivel(e: EstadoCardapio, agora: Date): JanelaVisivel | null {
  if (e.fase === 'carregando') return null;
  if (e.fase === 'pronto') return { ...e.cardapio.janela, origem: 'app' };
  return {
    ...AGENDA_PADRAO,
    ...proximaEntregaLocal(agora),
    aberto: true,
    pausado: false,
    esgotado: false,
    origem: 'local',
  };
}

/** Agenda (dias e horários) para os textos: a do banco ou a de hoje. */
export function agendaVisivel(e: EstadoCardapio): Agenda {
  return e.fase === 'pronto' ? e.cardapio.janela : AGENDA_PADRAO;
}

export interface Contatos {
  whatsapp: string;
  whatsappVisivel: string;
  whatsappLink: (mensagem?: string) => string;
  instagram: string;
  instagramUrl: string;
}

/** WhatsApp e Instagram configurados no app; sem o app, os do site. */
export function contatosVisiveis(e: EstadoCardapio): Contatos {
  const loja = e.fase === 'pronto' ? e.cardapio.loja : null;
  const numero = loja?.whatsapp ?? WHATSAPP_NUMBER;
  const completo = numero.length <= 11 ? `55${numero}` : numero;
  const instagram = loja?.instagram ?? INSTAGRAM_HANDLE;
  return {
    whatsapp: completo,
    whatsappVisivel: telefoneVisivel(completo),
    whatsappLink: (mensagem = 'Olá! Gostaria de fazer um pedido!') =>
      `https://wa.me/${completo}?text=${encodeURIComponent(mensagem)}`,
    instagram,
    instagramUrl: `https://www.instagram.com/${instagram}/`,
  };
}

// ---------------------------------------------------------------------------
// Fotos
// ---------------------------------------------------------------------------

export interface Foto {
  src: string;
  srcSet?: string;
}

/** Fotos reais do K-BAP que acompanham o site, em 3 larguras (WebP). */
export function fotoDoSite(nome: 'balde-gochujang' | 'balde-karaage'): Required<Foto> {
  const base = `/fotos/${nome}`;
  return {
    src: `${base}-800.webp`,
    srcSet: `${base}-480.webp 480w, ${base}-800.webp 800w, ${base}-1200.webp 1200w`,
  };
}

/**
 * Foto do produto: a que a equipe enviou no app; sem ela, a foto do site
 * correspondente ao sabor; sem nenhuma, o cartão mostra o galo.
 */
export function fotoDoProduto(p: Pick<Produto, 'nome' | 'foto'>): Foto | null {
  if (p.foto) return { src: p.foto };
  if (/gochujang/i.test(p.nome)) return fotoDoSite('balde-gochujang');
  if (/karaage/i.test(p.nome)) return fotoDoSite('balde-karaage');
  return null;
}
