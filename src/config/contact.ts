/**
 * Fonte única de verdade para os contatos e os endereços do K-BAP.
 * Trocar o número, o @ ou o endereço do app aqui atualiza a página inteira.
 */

/** Formato internacional, só dígitos — exigido pelo wa.me */
export const WHATSAPP_NUMBER = '5511976798541';

/** Como o número aparece para o cliente */
export const WHATSAPP_DISPLAY = '(11) 97679-8541';

export const INSTAGRAM_HANDLE = 'kbapchicken';
export const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM_HANDLE}`;

/** Link de WhatsApp com mensagem pré-preenchida. */
export const whatsappLink = (
  message = 'Olá! Gostaria de fazer um pedido!'
): string =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

/**
 * Endereço do app de pedidos (projeto kbap-crm na Vercel), sem barra no fim.
 * Vem da variável VITE_PEDIDOS_URL (veja o README). Sem ela, o botão de pedido
 * abre o WhatsApp e o cardápio aparece sem preços.
 */
function lerEnderecoPedidos(): string {
  const bruto = (import.meta.env.VITE_PEDIDOS_URL ?? '').trim().replace(/\/+$/, '');
  try {
    const url = new URL(bruto);
    return url.protocol === 'https:' || url.hostname === 'localhost' ? url.origin : '';
  } catch {
    return '';
  }
}

export const PEDIDOS_URL = lerEnderecoPedidos();

/** Para onde vai o botão "Fazer meu pedido". */
export const LINK_PEDIR = PEDIDOS_URL ? `${PEDIDOS_URL}/pedir` : whatsappLink();

/** O pedido abre no app (mesma aba) ou, sem o app configurado, no WhatsApp (nova aba). */
export const PEDIR_NO_APP = PEDIDOS_URL !== '';

/** Cardápio com preços e janela de encomendas, direto do banco do app. */
export const API_CARDAPIO = PEDIDOS_URL ? `${PEDIDOS_URL}/api/publico/cardapio` : '';

/** Política de privacidade (LGPD), publicada no app de pedidos. */
export const LINK_PRIVACIDADE = PEDIDOS_URL ? `${PEDIDOS_URL}/privacidade` : '';
