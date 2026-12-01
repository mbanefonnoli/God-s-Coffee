import type { Lang, L } from '@/content/site';

/** A value is "not yet real data" if it is empty or still carries a TODO marker. */
export function isTodo(value: string | undefined | null): boolean {
  if (!value) return true;
  return /^todo\b/i.test(value.trim());
}

/** A bilingual value is unusable if either language is still a TODO. */
export function isTodoL(value: L | undefined | null): boolean {
  if (!value) return true;
  return isTodo(value.ro) || isTodo(value.en);
}

/** Returns the value only when it is real data, otherwise undefined. */
export function real(value: string | undefined | null): string | undefined {
  return isTodo(value) ? undefined : (value as string);
}

/** `14 lei` in Romanian, `14 RON` in English. */
export function formatPrice(price: number, lang: Lang): string {
  const amount = Number.isInteger(price)
    ? String(price)
    : price.toFixed(2).replace('.', lang === 'ro' ? ',' : '.');
  return lang === 'ro' ? `${amount} lei` : `${amount} RON`;
}

/** Digits-only phone, safe for wa.me and tel: links. */
export function phoneDigits(value: string): string {
  return value.replace(/[^\d]/g, '');
}

/** wa.me deep link with a pre-filled message, or undefined if the number is a TODO. */
export function waLink(whatsapp: string, message: string): string | undefined {
  if (isTodo(whatsapp)) return undefined;
  const digits = phoneDigits(whatsapp);
  if (!digits) return undefined;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** tel: link, or undefined if the number is a TODO. */
export function telLink(phone: string): string | undefined {
  if (isTodo(phone)) return undefined;
  const digits = phoneDigits(phone);
  if (!digits) return undefined;
  return `tel:+${digits}`;
}

/** Maps "08:00 - 20:00" into schema.org opens/closes, or null if unparseable. */
export function parseTimeRange(time: string): { opens: string; closes: string } | null {
  const match = time.match(/(\d{1,2}[:.]\d{2})\s*[-–—]\s*(\d{1,2}[:.]\d{2})/);
  if (!match) return null;
  const norm = (t: string) => {
    const [h, m] = t.replace('.', ':').split(':');
    return `${h.padStart(2, '0')}:${m}`;
  };
  return { opens: norm(match[1]), closes: norm(match[2]) };
}

/** Maps a bilingual day range onto schema.org DayOfWeek names. */
const DAY_MAP: Array<{ test: RegExp; day: string }> = [
  { test: /^(luni|monday|mon)$/i, day: 'Monday' },
  { test: /^(marți|marti|tuesday|tue)$/i, day: 'Tuesday' },
  { test: /^(miercuri|wednesday|wed)$/i, day: 'Wednesday' },
  { test: /^(joi|thursday|thu)$/i, day: 'Thursday' },
  { test: /^(vineri|friday|fri)$/i, day: 'Friday' },
  { test: /^(sâmbătă|sambata|saturday|sat)$/i, day: 'Saturday' },
  { test: /^(duminică|duminica|sunday|sun)$/i, day: 'Sunday' },
];
const DAY_ORDER = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

export function parseDays(days: string): string[] {
  const parts = days.split(/[-–—]/).map((p) => p.trim());
  const named = parts.map((p) => DAY_MAP.find((d) => d.test.test(p))?.day);
  if (named.some((n) => !n)) return [];
  if (named.length === 1) return [named[0] as string];
  const from = DAY_ORDER.indexOf(named[0] as string);
  const to = DAY_ORDER.indexOf(named[named.length - 1] as string);
  if (from < 0 || to < 0) return [];
  return from <= to
    ? DAY_ORDER.slice(from, to + 1)
    : [...DAY_ORDER.slice(from), ...DAY_ORDER.slice(0, to + 1)];
}
