/**
 * Maps country codes to currency codes
 */
export const countryToCurrency: Record<string, string> = {
  'US': 'USD',
  'GB': 'GBP',
  'EU': 'EUR',
  'CA': 'CAD',
  'AU': 'AUD',
  'JP': 'JPY',
  'IN': 'INR',
  'PH': 'PHP',
  'MX': 'MXN',
  'NG': 'NGN',
  'KE': 'KES',
  'AUTO': 'EUR', // Auto-detect defaults to EUR (Germany)
  'PK': 'PKR',
  'BD': 'BDT',
  'EG': 'EGP',
  'ZA': 'ZAR',
  'BR': 'BRL',
  'CN': 'CNY',
  'SG': 'SGD',
  'HK': 'HKD',
  'NZ': 'NZD',
  'CH': 'CHF',
  'SE': 'SEK',
  'NO': 'NOK',
  'DK': 'DKK',
};

/**
 * Get currency code from country code
 * @param countryCode - Country code (e.g., 'US', 'GB')
 * @returns Currency code (e.g., 'USD', 'GBP')
 */
export function getCurrencyFromCountry(countryCode: string): string {
  return countryToCurrency[countryCode.toUpperCase()] || 'USD';
}

/**
 * Check if a string is a currency code (3 uppercase letters)
 * @param value - String to check
 * @returns true if it's a currency code, false otherwise
 */
export function isCurrencyCode(value: string): boolean {
  return /^[A-Z]{3}$/.test(value.toUpperCase());
}

/**
 * Get currency code - handles both currency codes and country codes
 * @param value - Currency code (e.g., 'USD') or country code (e.g., 'US')
 * @returns Currency code (e.g., 'USD', 'GBP')
 */
export function getCurrencyCode(value: string): string {
  const upperValue = value.toUpperCase();
  // If it's already a currency code (3 uppercase letters), return it
  if (isCurrencyCode(upperValue)) {
    return upperValue;
  }
  // Otherwise, try to map from country code
  return getCurrencyFromCountry(upperValue);
}

