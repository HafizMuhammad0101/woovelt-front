import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Transfer Fees Calculator - Compare Money Transfer Costs',
  description: 'Calculate exact transfer fees and exchange rates for international money transfers. Compare costs across Wise, Remitly, WorldRemit and more. Save money on your transfers.',
  keywords: [
    'transfer fees calculator',
    'money transfer costs',
    'exchange rate calculator',
    'international transfer fees',
    'Wise fees calculator',
    'Remitly cost calculator',
    'foreign exchange fees',
    'transfer cost comparison'
  ],
  openGraph: {
    title: 'Transfer Fees Calculator - Compare Money Transfer Costs',
    description: 'Calculate exact transfer fees and exchange rates for international money transfers. Compare costs across Wise, Remitly, WorldRemit and more.',
    type: 'website',
    images: [
      {
        url: '/android-chrome-512x512.png',
        width: 512,
        height: 512,
        alt: 'Transfer Fees Calculator - Money Transfer Cost Comparison',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Transfer Fees Calculator - Compare Money Transfer Costs',
    description: 'Calculate exact transfer fees and exchange rates for international money transfers. Compare costs across Wise, Remitly, WorldRemit and more.',
    images: ['/android-chrome-512x512.png'],
  },
  alternates: {
    canonical: 'https://woovelt.com/transfer-fees-calculator',
  },
};

export default function TransferFeesCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
