import { env } from "@/lib/env";

const waLink = (number: string, message?: string): string => {
  const url = `https://wa.me/${number}`;
  return message ? `${url}?text=${encodeURIComponent(message)}` : url;
};

export const whatsappUrl = (message?: string): string | null => {
  const number = env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  return number ? waLink(number, message) : null;
};

export const whatsappNumber = (): string | null => {
  const number = env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  if (!number) return null;

  const local = number.slice(2);
  return `+62 ${local.slice(0, 3)}-${local.slice(3, 7)}-${local.slice(7)}`;
};

export const whatsappTo = (phone: string, message?: string): string | null => {
  const digits = phone.replace(/\D/g, "");
  const number = digits.startsWith("0")
    ? `62${digits.slice(1)}`
    : digits.startsWith("8")
      ? `62${digits}`
      : digits;

  return /^62\d{8,13}$/.test(number) ? waLink(number, message) : null;
};
