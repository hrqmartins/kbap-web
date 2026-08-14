import { whatsappLink } from '../config/contact';

export const generateWhatsAppLink = (productName: string, size: string): string =>
  whatsappLink(`Olá! Gostaria de pedir um ${productName} de ${size}.`);