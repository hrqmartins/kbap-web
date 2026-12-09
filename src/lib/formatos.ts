/**
 * Datas, horas e dinheiro do jeito que o cliente lê.
 * Horários sempre no fuso de São Paulo, mesmo se a pessoa abrir a página de outro lugar.
 */

const FUSO = 'America/Sao_Paulo';

const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const DIAS_PLURAL = ['domingos', 'segundas', 'terças', 'quartas', 'quintas', 'sextas', 'sábados'];

const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

/** 3390 → 'R$ 33,90' */
export function reais(centavos: number): string {
  return moeda.format(centavos / 100).replace(/\s/g, ' ');
}

/** '19:00' → '19h' · '18:30' → '18h30' */
export function horaCurta(hora: string): string {
  const [h, m] = hora.slice(0, 5).split(':');
  if (!h) return '';
  return m && m !== '00' ? `${Number(h)}h${m}` : `${Number(h)}h`;
}

/** 'das 18h às 19h' */
export function faixaHorario(inicio: string, fim: string): string {
  return `das ${horaCurta(inicio)} às ${horaCurta(fim)}`;
}

/** 6 → 'sábado' */
export function nomeDia(dia: number): string {
  return DIAS[dia] ?? '';
}

/** 6 → 'no sábado' · 5 → 'na sexta' */
export function noDia(dia: number): string {
  return `${dia === 0 || dia === 6 ? 'no' : 'na'} ${nomeDia(dia)}`;
}

/** 6 → 'aos sábados' · 5 → 'às sextas' */
export function aosDias(dia: number): string {
  return `${dia === 0 || dia === 6 ? 'aos' : 'às'} ${DIAS_PLURAL[dia] ?? ''}`;
}

/** '2026-12-12' → dia da semana (0 = domingo … 6 = sábado) */
export function diaDaSemana(data: string): number {
  const [a, m, d] = data.split('-').map(Number);
  return new Date(Date.UTC(a, m - 1, d)).getUTCDay();
}

/** '2026-12-12' → '12/12' */
export function dataCurta(data: string): string {
  const [, m, d] = data.split('-');
  return `${d}/${m}`;
}

/** '2026-12-12' → 'sábado, 12/12' */
export function diaEData(data: string): string {
  return `${nomeDia(diaDaSemana(data))}, ${dataCurta(data)}`;
}

/** '2026-12-12' + n dias */
export function somarDias(data: string, n: number): string {
  const [a, m, d] = data.split('-').map(Number);
  return new Date(Date.UTC(a, m - 1, d + n)).toISOString().slice(0, 10);
}

const partes = new Intl.DateTimeFormat('en-US', {
  timeZone: FUSO,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
});

/** Data ('2026-12-11') e hora ('19:00') de um instante, no relógio de São Paulo. */
export function relogioSP(instante: Date): { data: string; hora: string } {
  const p: Record<string, string> = {};
  for (const { type, value } of partes.formatToParts(instante)) p[type] = value;
  return { data: `${p.year}-${p.month}-${p.day}`, hora: `${p.hour}:${p.minute}` };
}

/** Diferença entre o relógio de São Paulo e o UTC naquele instante, em ms. */
function deslocamentoSP(instante: Date): number {
  const p: Record<string, string> = {};
  for (const { type, value } of partes.formatToParts(instante)) p[type] = value;
  const comoUtc = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
  return comoUtc - Math.floor(instante.getTime() / 1000) * 1000;
}

/** '2026-12-11' + '19:00' em São Paulo → instante */
export function instanteSP(data: string, hora: string): Date {
  const [a, m, d] = data.split('-').map(Number);
  const [h, mi] = hora.split(':').map(Number);
  const relogio = Date.UTC(a, m - 1, d, h, mi);
  let palpite = relogio - deslocamentoSP(new Date(relogio));
  // segunda passada: acerta a virada de horário de verão, se um dia voltar a existir
  palpite = relogio - deslocamentoSP(new Date(palpite));
  return new Date(palpite);
}

/** Prazo por extenso: 'sexta, 11/12 às 19h' */
export function prazoPorExtenso(limite: string): string {
  const instante = new Date(limite);
  if (Number.isNaN(instante.getTime())) return '';
  const { data, hora } = relogioSP(instante);
  return `${diaEData(data)} às ${horaCurta(hora)}`;
}

export interface TempoRestante {
  encerrado: boolean;
  dias: number;
  horas: number;
  minutos: number;
  segundos: number;
}

/** Quanto falta até o fechamento das encomendas. */
export function tempoRestante(limite: string | null, agora: Date): TempoRestante {
  const fim = limite ? new Date(limite).getTime() : Number.NaN;
  const ms = Number.isNaN(fim) ? 0 : fim - agora.getTime();
  if (ms <= 0) return { encerrado: true, dias: 0, horas: 0, minutos: 0, segundos: 0 };
  const total = Math.floor(ms / 1000);
  return {
    encerrado: false,
    dias: Math.floor(total / 86_400),
    horas: Math.floor((total % 86_400) / 3600),
    minutos: Math.floor((total % 3600) / 60),
    segundos: total % 60,
  };
}

/** 'fecha em 2 dias e 5 h' · 'fecha em 3 h e 12 min' · 'fecha em 8 min' */
export function textoRestante(t: TempoRestante): string {
  if (t.encerrado) return 'encerrado';
  if (t.dias > 0) return `fecha em ${t.dias} ${t.dias === 1 ? 'dia' : 'dias'}${t.horas ? ` e ${t.horas} h` : ''}`;
  if (t.horas > 0) return `fecha em ${t.horas} h${t.minutos ? ` e ${t.minutos} min` : ''}`;
  return `fecha em ${Math.max(t.minutos, 1)} min`;
}

export interface Agenda {
  dia_limite: number;
  hora_limite: string;
  dia_entrega: number;
  entrega_inicio: string;
  entrega_fim: string;
}

/** Como o K-BAP funciona hoje: encomendas até sexta às 19h, entrega no sábado das 18h às 19h. */
export const AGENDA_PADRAO: Agenda = {
  dia_limite: 5,
  hora_limite: '19:00',
  dia_entrega: 6,
  entrega_inicio: '18:00',
  entrega_fim: '19:00',
};

/**
 * Próxima data de entrega e o fechamento das encomendas, calculados no aparelho.
 * Só é usado quando o app de pedidos não responde; segue a mesma regra do banco
 * (app_private.proxima_entrega), sem conhecer pausas nem datas fechadas.
 */
export function proximaEntregaLocal(agora: Date, agenda: Agenda = AGENDA_PADRAO): { data_entrega: string; limite: string } {
  const hoje = relogioSP(agora).data;
  const antecedencia = (agenda.dia_entrega - agenda.dia_limite + 7) % 7;
  for (let i = 0; i <= 14; i += 1) {
    const data = somarDias(hoje, i);
    if (diaDaSemana(data) !== agenda.dia_entrega) continue;
    const limite = instanteSP(somarDias(data, -antecedencia), agenda.hora_limite);
    if (agora.getTime() >= limite.getTime()) continue;
    return { data_entrega: data, limite: limite.toISOString() };
  }
  // não acontece com uma agenda semanal válida; mantém a página de pé mesmo assim
  const data = somarDias(hoje, 7);
  return { data_entrega: data, limite: instanteSP(data, agenda.hora_limite).toISOString() };
}

/** Lista legível: ['Pix', 'dinheiro', 'cartão'] → 'Pix, dinheiro ou cartão' */
export function listaOu(itens: string[]): string {
  if (itens.length <= 1) return itens[0] ?? '';
  return `${itens.slice(0, -1).join(', ')} ou ${itens[itens.length - 1]}`;
}

/** '5511976798541' → '(11) 97679-8541' */
export function telefoneVisivel(digitos: string): string {
  const d = digitos.length > 11 && digitos.startsWith('55') ? digitos.slice(2) : digitos;
  if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return digitos;
}
