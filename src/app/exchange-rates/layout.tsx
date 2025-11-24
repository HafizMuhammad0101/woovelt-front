import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Best Exchange Rates Today - Live Currency Converter',
  description: 'Get the best exchange rates from top money transfer providers. Compare live rates for USD to EUR, GBP, JPY, AUD and more. Find the lowest fees and best rates for international transfers.',
  keywords: [
    'best exchange rates',
    'live currency converter',
    'USD to EUR rate',
    'GBP exchange rate',
    'currency exchange comparison',
    'forex rates today',
    'international money transfer rates',
    'lowest exchange fees'
  ],
  openGraph: {
    title: 'Best Exchange Rates Today - Live Currency Converter',
    description: 'Get the best exchange rates from top money transfer providers. Compare live rates for USD to EUR, GBP, JPY, AUD and more.',
    type: 'website',
    images: [
      {
        url: '/android-chrome-512x512.png',
        width: 512,
        height: 512,
        alt: 'Best Exchange Rates - Live Currency Converter',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Exchange Rates Today - Live Currency Converter',
    description: 'Get the best exchange rates from top money transfer providers. Compare live rates for USD to EUR, GBP, JPY, AUD and more.',
    images: ['/android-chrome-512x512.png'],
  },
  alternates: {
    canonical: 'https://woovelt.com/exchange-rates',
  },
};

export default function ExchangeRatesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
