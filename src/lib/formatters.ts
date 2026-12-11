import type {ListingIntent} from '../types/property';

export function formatCurrency(value: number, intent?: ListingIntent, currency = 'USD') {
  const formatted = new Intl.NumberFormat('en-US', {style: 'currency', currency, maximumFractionDigits: 0}).format(value);
  return intent === 'rent' ? `${formatted} / mo` : formatted;
}

export function formatNumber(value?: number) {
  if (!value) return '—';
  return new Intl.NumberFormat('en-US').format(value);
}

export function labelize(value: string) {
  return value.replace(/-/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}
