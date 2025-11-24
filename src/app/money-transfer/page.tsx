import React from 'react';
import type { Metadata } from 'next';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, Shield, Globe } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Top Money Transfer Companies 2024 - Compare & Save',
  description: 'Compare the best international money transfer companies. Find top-rated providers like Wise, Remitly, and WorldRemit. Save up to 85% on fees with our comprehensive comparison.',
  keywords: [
    'top money transfer companies',
    'best international transfer services',
    'money transfer providers comparison',
    'Wise vs Remitly',
    'WorldRemit review',
    'best exchange rates',
    'lowest transfer fees',
    'secure money transfers 2024'
  ],
  openGraph: {
    title: 'Top Money Transfer Companies 2024 - Compare & Save',
    description: 'Compare the best international money transfer companies. Find top-rated providers like Wise, Remitly, and WorldRemit. Save up to 85% on fees.',
    type: 'website',
    images: [
      {
        url: '/android-chrome-512x512.png',
        width: 512,
        height: 512,
        alt: 'Top Money Transfer Companies Comparison',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Top Money Transfer Companies 2024 - Compare & Save',
    description: 'Compare the best international money transfer companies. Find top-rated providers like Wise, Remitly, and WorldRemit.',
    images: ['/android-chrome-512x512.png'],
  },
  alternates: {
    canonical: 'https://woovelt.com/money-transfer',
  },
};

export default function MoneyTransferPage() {
  const topProviders = [
    {
      id: '1',
      name: 'Wise',
      logo: 'W',
      rating: 4.8,
      reviews: 125000,
      description: 'Best overall for international transfers with transparent fees',
      features: ['Multi-currency account', 'Bank transfers', 'Debit card funding'],
      minFee: 0.43,
      maxFee: 8.50,
      avgRate: 'Real exchange rate',
      transferTime: '1-2 business days',
      countries: 80,
      isTopChoice: true,
    },
    {
      id: '2',
      name: 'Remitly',
      logo: 'R',
      rating: 4.6,
      reviews: 89000,
      description: 'Express transfers with cash pickup options worldwide',
      features: ['Express delivery', 'Cash pickup', 'Bank deposit'],
      minFee: 1.99,
      maxFee: 12.99,
      avgRate: 'Market rate + margin',
      transferTime: 'Within minutes',
      countries: 170,
    },
    {
      id: '3',
      name: 'WorldRemit',
      logo: 'WR',
      rating: 4.5,
      reviews: 65000,
      description: 'Wide coverage with mobile money options',
      features: ['Mobile money', 'Airtime top-up', 'Bank transfer'],
      minFee: 2.99,
      maxFee: 15.99,
      avgRate: 'Market rate + margin',
      transferTime: '1-3 business days',
      countries: 130,
    },
    {
      id: '4',
      name: 'Paysend',
      logo: 'P',
      rating: 4.4,
      reviews: 42000,
      description: 'Global account with low fixed fees for card transfers',
      features: ['Global account', 'Card to card', 'Bank transfers'],
      minFee: 1.50,
      maxFee: 5.00,
      avgRate: 'Market rate + small margin',
      transferTime: '1-3 business days',
      countries: 70,
    },
    {
      id: '5',
      name: 'TransferGo',
      logo: 'TG',
      rating: 4.7,
      reviews: 35000,
      description: 'Fast European transfers with competitive rates',
      features: ['Express delivery', 'Bank transfer', 'Mobile app'],
      minFee: 0.99,
      maxFee: 6.99,
      avgRate: 'Real-time rates',
      transferTime: 'Within 30 minutes',
      countries: 47,
    },
    {
      id: '6',
      name: 'Remitbee',
      logo: 'RB',
      rating: 4.3,
      reviews: 28000,
      description: 'Canadian-focused with Interac e-Transfer support',
      features: ['Interac e-Transfer', 'Cash pickup', 'Bank transfer'],
      minFee: 3.99,
      maxFee: 7.50,
      avgRate: 'Market rate',
      transferTime: '2-3 business days',
      countries: 30,
    },
    {
      id: '7',
      name: 'Instarem',
      logo: 'I',
      rating: 4.6,
      reviews: 52000,
      description: 'Digital-first with competitive rates for Asia-Pacific',
      features: ['Digital wallet', 'Bank transfer', 'Express delivery'],
      minFee: 2.99,
      maxFee: 8.99,
      avgRate: 'Mid-market rate',
      transferTime: '1-2 business days',
      countries: 55,
    },
    {
      id: '8',
      name: 'Sendwave',
      logo: 'S',
      rating: 4.4,
      reviews: 31000,
      description: 'Fee-free transfers to Africa with mobile money',
      features: ['No fees', 'Mobile money', 'Instant transfer'],
      minFee: 0.00,
      maxFee: 0.00,
      avgRate: 'Competitive rates',
      transferTime: 'Within minutes',
      countries: 20,
    },
    {
      id: '9',
      name: 'Xe Money',
      logo: 'X',
      rating: 4.4,
      reviews: 45000,
      description: 'Trusted currency specialist with competitive rates',
      features: ['Rate alerts', 'Forward contracts', 'Regular payments'],
      minFee: 0,
      maxFee: 4.99,
      avgRate: 'Competitive rates',
      transferTime: '1-4 business days',
      countries: 220,
    },
    {
      id: '10',
      name: 'MoneyGram',
      logo: 'MG',
      rating: 4.2,
      reviews: 120000,
      description: 'Established network with cash pickup locations',
      features: ['Cash pickup', 'Agent locations', 'Mobile app'],
      minFee: 1.99,
      maxFee: 19.99,
      avgRate: 'Standard rates',
      transferTime: 'Within hours',
      countries: 200,
    },
    {
      id: '11',
      name: 'Western Union',
      logo: 'WU',
      rating: 4.1,
      reviews: 200000,
      description: 'Global reach with extensive agent network',
      features: ['Agent network', 'Cash services', 'Bill payment'],
      minFee: 4.99,
      maxFee: 25.99,
      avgRate: 'Standard rates',
      transferTime: 'Within hours',
      countries: 200,
    },
  ];

  return (
    <div className="bg-gradient-subtle">

      {/* Hero Section */}
      <section className="py-8 md:py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-8 md:mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-4 md:mb-6 bg-gradient-primary bg-clip-text text-transparent">
              Top Money Transfer Companies
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
              Compare the best international money transfer services. Save up to 85% compared to traditional banks
              with transparent fees and competitive exchange rates.
            </p>
          </div>
        </div>
      </section>

      {/* Providers Grid */}
      <section className="pb-12 md:pb-20 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8 max-w-7xl mx-auto">
            {topProviders.map((provider, index) => (
              <Card key={provider.id} className={`card-provider hover-lift ${provider.isTopChoice ? 'ring-2 ring-primary' : ''}`}>
                {provider.isTopChoice && (
                  <div className="absolute -top-3 left-4 md:left-6">
                    <Badge className="bg-primary text-primary-foreground font-medium text-xs md:text-sm">
                      🏆 Top Choice
                    </Badge>
                  </div>
                )}

                <CardHeader className="pb-3 md:pb-4 px-4 md:px-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3 md:gap-4 flex-1 min-w-0">
                      <div className="w-12 h-12 md:w-16 md:h-16 bg-background-subtle rounded-xl flex items-center justify-center border shadow-sm flex-shrink-0">
                        <span className="text-xl md:text-2xl font-bold text-primary">{provider.logo}</span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-heading font-bold text-lg md:text-xl truncate">{provider.name}</h3>
                        <div className="flex items-center gap-1 mb-1 md:mb-2">
                          <Star className="h-3 w-3 md:h-4 md:w-4 fill-current text-warning" />
                          <span className="font-medium text-sm md:text-base">{provider.rating}</span>
                          <span className="text-muted-foreground text-xs md:text-sm hidden sm:inline">
                            ({provider.reviews.toLocaleString()} reviews)
                          </span>
                        </div>
                        <p className="text-xs md:text-sm text-muted-foreground line-clamp-2">{provider.description}</p>
                      </div>
                    </div>
                    <div className="text-right ml-2 flex-shrink-0">
                      <div className="text-xs md:text-sm text-muted-foreground mb-1">Rank</div>
                      <div className="text-xl md:text-2xl font-heading font-bold text-primary">#{index + 1}</div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4 md:space-y-6 px-4 md:px-6">
                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 gap-2 md:gap-4">
                    <div className="bg-background-subtle p-3 md:p-4 rounded-lg">
                      <div className="text-xs md:text-sm text-muted-foreground mb-1">Fees Range</div>
                      <div className="font-heading font-bold text-sm md:text-base">${provider.minFee} - ${provider.maxFee}</div>
                    </div>
                    <div className="bg-background-subtle p-3 md:p-4 rounded-lg">
                      <div className="text-xs md:text-sm text-muted-foreground mb-1">Transfer Time</div>
                      <div className="font-heading font-bold text-xs md:text-sm">{provider.transferTime}</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 md:gap-4">
                    <div className="bg-background-subtle p-3 md:p-4 rounded-lg">
                      <div className="text-xs md:text-sm text-muted-foreground mb-1">Exchange Rate</div>
                      <div className="font-medium text-xs md:text-sm">{provider.avgRate}</div>
                    </div>
                    <div className="bg-background-subtle p-3 md:p-4 rounded-lg">
                      <div className="text-xs md:text-sm text-muted-foreground mb-1">Countries</div>
                      <div className="font-heading font-bold text-sm md:text-base">{provider.countries}+</div>
                    </div>
                  </div>

                  {/* Features */}
                  <div>
                    <div className="text-xs md:text-sm font-medium mb-2">Key Features</div>
                    <div className="flex flex-wrap gap-1 md:gap-2">
                      {provider.features.map((feature, featureIndex) => (
                        <Badge key={featureIndex} variant="secondary" className="text-xs px-2 py-1">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Trust Indicators */}
                  <div className="flex items-center justify-between text-xs md:text-sm flex-wrap gap-2">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Shield className="h-3 w-3 md:h-4 md:w-4" />
                      <span>Regulated & Secure</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Globe className="h-3 w-3 md:h-4 md:w-4" />
                      <span>Global coverage</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 md:gap-3">
                    <Button variant="outline" className="flex-1 text-sm" size="sm">
                      View Details
                    </Button>
                    <Button className="flex-1 btn-primary text-sm" size="sm">
                      Compare Rates
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA Section */}
          <div className="text-center mt-12 md:mt-16">
            <Card className="card-elevated max-w-2xl mx-auto">
              <CardContent className="p-6 md:p-8">
                <h3 className="text-xl md:text-2xl font-heading font-bold mb-4">
                  Ready to Send Money?
                </h3>
                <p className="text-muted-foreground mb-6">
                  Use our comparison tool to find the best rates and fees for your specific transfer
                </p>
                <Button size="lg" className="btn-primary">
                  Start Comparison
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
