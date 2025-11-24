import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy - Woovelt',
  description: 'Read Woovelt\'s privacy policy to understand how we collect, use, and protect your personal information when you use our money transfer comparison platform.',
  keywords: [
    'privacy policy',
    'Woovelt privacy',
    'data protection',
    'personal information',
    'privacy terms',
    'user data policy',
    'information security'
  ],
  openGraph: {
    title: 'Privacy Policy - Woovelt',
    description: 'Read Woovelt\'s privacy policy to understand how we collect, use, and protect your personal information.',
    type: 'website',
    images: [
      {
        url: '/android-chrome-512x512.png',
        width: 512,
        height: 512,
        alt: 'Woovelt Privacy Policy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privacy Policy - Woovelt',
    description: 'Read Woovelt\'s privacy policy to understand how we collect, use, and protect your personal information.',
    images: ['/android-chrome-512x512.png'],
  },
  alternates: {
    canonical: 'https://woovelt.com/privacy-policy',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-gradient-subtle">

      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl font-heading font-bold mb-8 bg-gradient-primary bg-clip-text text-transparent">
            Privacy Policy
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
