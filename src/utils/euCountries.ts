/**
 * List of EU country codes that use EUR currency
 * This helps match users from EU countries to the EU corridor
 */
export const EU_COUNTRIES = [
  'AT', // Austria
  'BE', // Belgium
  'CY', // Cyprus
  'EE', // Estonia
  'FI', // Finland
  'FR', // France
  'DE', // Germany
  'GR', // Greece
  'IE', // Ireland
  'IT', // Italy
  'LV', // Latvia
  'LT', // Lithuania
  'LU', // Luxembourg
  'MT', // Malta
  'NL', // Netherlands
  'PT', // Portugal
  'SK', // Slovakia
  'SI', // Slovenia
  'ES', // Spain
];

/**
 * Check if a country code is an EU country that uses EUR
 * @param countryCode - Country code (e.g., 'FR', 'DE')
 * @returns true if it's an EU country
 */
export function isEUCountry(countryCode: string): boolean {
  return EU_COUNTRIES.includes(countryCode.toUpperCase());
}

