/**
 * Maps country codes to flag emojis
 */
export const countryToFlag: Record<string, string> = {
  'US': '🇺🇸',
  'GB': '🇬🇧',
  'EU': '🇪🇺',
  'CA': '🇨🇦',
  'AU': '🇦🇺',
  'IN': '🇮🇳',
  'PH': '🇵🇭',
  'MX': '🇲🇽',
  'NG': '🇳🇬',
  'KE': '🇰🇪',
  'DE': '🇩🇪',
  'JP': '🇯🇵',
  'PK': '🇵🇰',
  'BD': '🇧🇩',
  'EG': '🇪🇬',
  'ZA': '🇿🇦',
  'BR': '🇧🇷',
  'CN': '🇨🇳',
  'SG': '🇸🇬',
  'HK': '🇭🇰',
  'NZ': '🇳🇿',
  'CH': '🇨🇭',
  'SE': '🇸🇪',
  'NO': '🇳🇴',
  'DK': '🇩🇰',
  'AUTO': '🇩🇪', // Auto-detect uses Germany flag
};

/**
 * Get flag emoji from country code
 * @param countryCode - Country code (e.g., 'US', 'GB')
 * @returns Flag emoji
 */
export function getFlagFromCountry(countryCode: string): string {
  return countryToFlag[countryCode.toUpperCase()] || '🌍';
}

