export const generateWhatsAppLink = (productName: string, size: string): string => {
  const phoneNumber = "5511975796541";
  const text = `Olá! Gostaria de pedir um ${productName} de ${size}.`;
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
};