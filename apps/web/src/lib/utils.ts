import dayjs from 'dayjs';
import 'dayjs/locale/vi';

dayjs.locale('vi');

/**
 * Format date to Vietnamese locale string
 */
export function formatDate(date: string | Date, format = 'DD/MM/YYYY'): string {
  return dayjs(date).format(format);
}

/**
 * Format datetime to Vietnamese locale string
 */
export function formatDateTime(date: string | Date): string {
  return dayjs(date).format('DD/MM/YYYY HH:mm');
}

/**
 * Calculate age from date of birth
 */
export function calculateAge(dateOfBirth: string | Date): number {
  return dayjs().diff(dayjs(dateOfBirth), 'year');
}

/**
 * Format VND currency
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(amount);
}

/**
 * Format phone number for display
 */
export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `${cleaned.slice(0, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(7)}`;
  }
  return phone;
}

/**
 * Get gender display text
 */
export function getGenderText(gender: 'male' | 'female' | 'other', locale = 'vi'): string {
  const map: Record<string, Record<string, string>> = {
    vi: { male: 'Nam', female: 'Nu\u0303', other: 'Kha\u0301c' },
    en: { male: 'Male', female: 'Female', other: 'Other' },
  };
  return map[locale]?.[gender] ?? gender;
}

/**
 * Resolve tenant slug from hostname
 */
export function getTenantSlugFromHostname(hostname: string): string | null {
  // Pattern: {slug}.emr.vn or {slug}.localhost
  const parts = hostname.split('.');
  if (parts.length >= 2) {
    const slug = parts[0];
    if (slug && slug !== 'www' && slug !== 'app') {
      return slug;
    }
  }
  return null;
}
