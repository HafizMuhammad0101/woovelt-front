import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Compare Money Transfer Services | Best Rates & Fees',
  description: 'Compare international money transfer services side-by-side. Find the best exchange rates, lowest fees, and fastest transfers. Save up to 85% on your international transfers.',
  keywords: [
    'compare money transfer',
    'international money transfer comparison',
    'best exchange rates',
    'lowest transfer fees',
    'compare providers',
    'money transfer rates',
    'international payments comparison',
    'transfer fee calculator',
    'best money transfer services'
  ],
  openGraph: {
    title: 'Compare Money Transfer Services | Best Rates & Fees',
    description: 'Compare international money transfer services side-by-side. Find the best exchange rates, lowest fees, and fastest transfers.',
    type: 'website',
    images: [
      {
        url: '/android-chrome-512x512.png',
        width: 512,
        height: 512,
        alt: 'Compare Money Transfer Services - Woovelt',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Compare Money Transfer Services | Best Rates & Fees',
    description: 'Compare international money transfer services side-by-side. Find the best exchange rates, lowest fees, and fastest transfers.',
    images: ['/android-chrome-512x512.png'],
  },
  alternates: {
    canonical: 'https://woovelt.com/compare',
  },
};

export default function CompareLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
