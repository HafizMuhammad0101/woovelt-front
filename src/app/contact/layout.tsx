import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Woovelt - Get Support & Help',
  description: 'Get in touch with Woovelt for support, partnership inquiries, or general questions about our money transfer comparison platform. We\'re here to help with your international transfer needs.',
  keywords: [
    'contact Woovelt',
    'customer support',
    'money transfer help',
    'technical support',
    'partnership inquiries',
    'Woovelt support',
    'international payments support',
    'customer service'
  ],
  openGraph: {
    title: 'Contact Woovelt - Get Support & Help',
    description: 'Get in touch with Woovelt for support, partnership inquiries, or general questions about our money transfer comparison platform.',
    type: 'website',
    images: [
      {
        url: '/android-chrome-512x512.png',
        width: 512,
        height: 512,
        alt: 'Contact Woovelt Support',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Woovelt - Get Support & Help',
    description: 'Get in touch with Woovelt for support, partnership inquiries, or general questions about our money transfer comparison platform.',
    images: ['/android-chrome-512x512.png'],
  },
  alternates: {
    canonical: 'https://woovelt.com/contact',
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
