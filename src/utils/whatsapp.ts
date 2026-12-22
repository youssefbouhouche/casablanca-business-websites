/** Normalise a phone number to international digits for tel:/wa.me links. */
export function normalizePhone(raw: string, countryCode = '212'): string {
  let digits = raw.replace(/[^\d+]/g, '');
  if (digits.startsWith('+')) digits = digits.slice(1);
  else if (digits.startsWith('00')) digits = digits.slice(2);
  else if (digits.startsWith('0')) digits = countryCode + digits.slice(1);
  return digits.replace(/\D/g, '');
}

export const telHref = (raw: string, countryCode?: string) => `tel:+${normalizePhone(raw, countryCode)}`;

export function whatsappHref(raw: string, message: string, countryCode?: string): string {
  const number = normalizePhone(raw, countryCode);
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function isPlausiblePhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  return digits.length >= 9 && digits.length <= 15;
}
