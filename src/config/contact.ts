/**
 * Fonte única de verdade para os contatos do K-BAP.
 * Trocar o número ou o @ aqui atualiza header, footer e CTA de uma vez.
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
