import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service - Woovelt',
  description: 'Read Woovelt\'s terms of service to understand the conditions for using our money transfer comparison platform and the services we provide.',
  keywords: [
    'terms of service',
    'Woovelt terms',
    'user agreement',
    'service conditions',
    'platform terms',
    'usage policy',
    'legal terms'
  ],
  openGraph: {
    title: 'Terms of Service - Woovelt',
    description: 'Read Woovelt\'s terms of service to understand the conditions for using our money transfer comparison platform.',
    type: 'website',
    images: [
      {
        url: '/android-chrome-512x512.png',
        width: 512,
        height: 512,
        alt: 'Woovelt Terms of Service',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Terms of Service - Woovelt',
    description: 'Read Woovelt\'s terms of service to understand the conditions for using our money transfer comparison platform.',
    images: ['/android-chrome-512x512.png'],
  },
  alternates: {
    canonical: 'https://woovelt.com/terms-of-service',
  },
};

export default function TermsOfServicePage() {
  return (
    <div className="bg-gradient-subtle">

      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl font-heading font-bold mb-8 bg-gradient-primary bg-clip-text text-transparent">
            Terms of Service
          </h1>
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground mb-8">Last updated: January 2024</p>
            <p>Content will be added here...</p>
          </div>
        </div>
      </section>
    </div>
  );
}
