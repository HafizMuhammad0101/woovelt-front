import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import { ClientProviders } from "@/components/ClientProviders";
import { ConditionalLayout } from "@/components/ConditionalLayout";
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Woovelt - Elevate Your Money Transfer Experience',
    template: '%s | Woovelt'
  },
  description: 'Climb to clearer rates with Woovelt. Compare international money transfer services and save up to 85% on fees. Real exchange rates, transparent fees, and secure transfers.',
  keywords: [
    'money transfer',
    'international payments',
    'currency exchange',
    'compare rates',
    'save money',
    'foreign exchange',
    'remittance',
    'bank transfer',
    'exchange rate comparison',
    'transfer fees',
    'international money transfer'
  ],
  authors: [{ name: 'Woovelt', url: 'https://woovelt.com' }],
  creator: 'Woovelt',
  publisher: 'Woovelt',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Woovelt - Elevate Your Money Transfer Experience',
    description: 'Climb to clearer rates with Woovelt. Compare international money transfer services and save up to 85% on fees. Real exchange rates, transparent fees, and secure transfers.',
    url: 'https://woovelt.com',
    siteName: 'Woovelt',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/android-chrome-512x512.png',
        width: 512,
        height: 512,
        alt: 'Woovelt - Money Transfer Comparison Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Woovelt - Elevate Your Money Transfer Experience',
    description: 'Climb to clearer rates with Woovelt. Compare international money transfer services and save up to 85% on fees.',
    images: ['/android-chrome-512x512.png'],
    creator: '@woovelt',
  },
  verification: {
    google: 'google-site-verification',
  },
  alternates: {
    canonical: 'https://woovelt.com',
  },
  category: 'Finance',
  other: {
    'article:author': 'Woovelt',
    'article:publisher': 'https://woovelt.com',
    'article:section': 'Money Transfer',
    'og:site_name': 'Woovelt',
    'og:locale': 'en_US',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-sans">
        <ClientProviders>
          <ConditionalLayout>
            {children}
          </ConditionalLayout>
        </ClientProviders>
      </body>
    </html>
  );
}
