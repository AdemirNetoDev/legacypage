export const WHATSAPP_NUMBER = "5522998890434";

export function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function productMessage(nome: string): string {
  return `Olá! Quero saber mais sobre o relógio ${nome} que vi no site da Legacy Club.`;
}

export const GENERAL_MESSAGE =
  "Olá, gostaria de saber mais sobre os relógios da Legacy Club.";
