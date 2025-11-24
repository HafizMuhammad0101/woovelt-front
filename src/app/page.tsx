"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { TransferCalculator } from '@/components/TransferCalculator';
import { ProviderCard } from '@/components/ProviderCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Shield,
  Zap,
  DollarSign,
  Users,
  TrendingUp,
  CheckCircle,
  Star,
  ArrowRight,
  Globe
} from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from '@/components/ui/carousel';
import Image from 'next/image';

// Import logos with proper paths
import remitbeeLogo from '@/assets/remitbee-logo.png';
import ofxLogo from '@/assets/OFX_Logo.png';
import westernUnionLogo from '@/assets/Western-Union-Logo.png';
import moneyGramLogo from '@/assets/MoneyGram-Logo.png';
import xeLogo from '@/assets/XE-logo.png';
import paysendLogo from '@/assets/paysend.webp';
import transfergoLogo from '@/assets/transfergo.avif';
import worldRemitLogo from '@/assets/WorldRemit_logo.png';
import sendwaveLogo from '@/assets/sendwave-logo.svg';
import wiseLogo from '@/assets/Wise_Logo_512x124.svg';
import instaremLogo from '@/assets/instarem-logo.png';
import xoomLogo from '@/assets/xoom-logo-en.svg';
import remitlyLogo from '@/assets/remitly.png';
import payoneerLogo from '@/assets/payoneer-logo.png';

interface Provider {
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  logo: any;
  href: string;
}

const Index = () => {
  const router = useRouter();
  const providers: Provider[] = [
    {name: 'Wise', logo: wiseLogo, href:'https://wise.prf.hn/click/camref:1110lkRvv'},
    {name: 'Remitly', logo: remitlyLogo, href:'https://remitly.tod8mp.net/c/6443549/1417996/10408'},
    {name: 'WorldRemit', logo: worldRemitLogo, href:'https://worldremit.com'},
    {name: 'Paysend', logo: paysendLogo, href:'https://paysend.tod8mp.net/c/6443549/1417996/10408'},
    {name: 'TransferGo', logo: transfergoLogo, href:'https://transfergo.com'},
    {name: 'Remitbee', logo: remitbeeLogo, href:'https://remitbee.com'},
    {name: 'Instarem', logo: instaremLogo, href:'https://instarem.prf.hn/click/camref:1101l5smHL'},
    {name: 'Sendwave', logo: sendwaveLogo, href:'https://sendwave.com'},
    {name: 'Xoom', logo: xoomLogo, href:'https://xoom.com'},
    {name: 'OFX', logo: ofxLogo, href:'https://ofx.com'},
    {name: 'Western Union', logo: westernUnionLogo, href:'https://westernunion.com'},
    {name: 'MoneyGram', logo: moneyGramLogo, href:'https://moneygram.com'},
    {name: 'XE', logo: xeLogo, href:'https://xe.com'},
    {name: 'Payoneer', logo: payoneerLogo, href:'http://tracking.payoneer.com/SH6Jf'},
  ]
  const [api, setApi] = React.useState<CarouselApi | null>(null);
  React.useEffect(() => {
    if (!api) return;
    const id = window.setInterval(() => api.scrollNext(), 2500);
    return () => window.clearInterval(id);
  }, [api]);
  // Featured providers for homepage preview
  const featuredProviders = [
    {
      id: '1',
      name: 'Wise',
      logo: 'W',
      rating: 4.8,
      totalReviews: 125000,
      exchangeRate: 1.2453,
      totalFees: 8.50,
      transferTime: '1-2 business days',
      recipientReceives: 1237,
      youSave: 45,
      features: ['Bank transfer', 'Debit card', 'Multi-currency account'],
      isRecommended: true,
    },
    {
      id: '2',
      name: 'Remitly',
      logo: 'R',
      rating: 4.6,
      totalReviews: 89000,
      exchangeRate: 1.2441,
      totalFees: 12.99,
      transferTime: 'Within minutes',
      recipientReceives: 1232,
      youSave: 40,
      features: ['Express delivery', 'Cash pickup', 'Bank deposit'],
    },
  ];

  const trustMetrics = [
    { icon: Users, label: 'Trusted by', value: '15M+', description: 'customers worldwide' },
    { icon: DollarSign, label: 'Total saved', value: '$12B+', description: 'compared to banks' },
    { icon: Globe, label: 'Countries', value: '100+', description: 'supported globally' },
    { icon: Shield, label: 'Regulated', value: '100%', description: 'secure transfers' },
  ];

  const benefits = [
    {
      icon: TrendingUp,
      title: 'Save up to 85%',
      description: 'Compared to traditional banks with transparent fees and real exchange rates'
    },
    {
      icon: Zap,
      title: 'Lightning fast',
      description: 'Send money in minutes with express delivery options'
    },
    {
      icon: Shield,
      title: 'Bank-level security',
      description: 'All providers are regulated and your money is protected'
    },
    {
      icon: CheckCircle,
      title: 'No hidden fees',
      description: 'Compare all costs upfront with our transparent comparison tool'
    }
  ];

  return (
    <div className="bg-gradient-subtle">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
              Climb to Clearer Rates
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Elevate your money transfer experience with intelligent comparison technology.
              Save up to 85% and find the perfect provider for your needs.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <Badge variant="secondary" className="text-sm">
                <CheckCircle className="h-4 w-4 mr-1" />
                No hidden fees
              </Badge>
              <Badge variant="secondary" className="text-sm">
                <Shield className="h-4 w-4 mr-1" />
                Regulated providers only
              </Badge>
              <Badge variant="secondary" className="text-sm">
                <Zap className="h-4 w-4 mr-1" />
                Real-time rates
              </Badge>
            </div>
          </div>


      {/* Providers Logos Carousel */}
      <section className="py-10 md:py-14 lg:py-16">
        <div className="container mx-auto max-md:px-0">
          <Carousel opts={{ align: 'start', loop: true }} setApi={setApi}>
            <CarouselContent className="-ml-2 md:-ml-4">
              {providers.map((obj) => (
                  <CarouselItem key={obj.name} className="basis-1/2 sm:basis-1/3 md:basis-1/6 pl-2 md:pl-4">
                    <a href={obj.href} target="_blank" rel="noopener noreferrer" className="h-16 md:h-20 rounded-xl bg-card border border-card-border flex items-center justify-center shadow-sm hover-scale p-2" aria-label={`${obj.name} logo`}>
                      <Image
                        src={obj.logo}
                        alt={`${obj.name} logo`}
                        width={80}
                        height={40}
                        className="w-full h-full object-contain"
                        priority={false}
                      />
                    </a>
                  </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </section>

          <TransferCalculator />
        </div>
      </section>

      {/* Trust Metrics */}
      <section className="py-16 px-4 bg-card">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {trustMetrics.map((metric, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-subtle rounded-lg mb-4">
                  <metric.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="text-3xl font-heading font-bold text-primary mb-1">
                  {metric.value}
                </div>
                <div className="text-sm font-medium text-foreground">{metric.label}</div>
                <div className="text-xs text-muted-foreground">{metric.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Providers */}
      <section className="py-20 px-4" id="providers">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-heading font-bold mb-4">
              Featured Transfer Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Top-rated providers trusted by millions for international money transfers
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {featuredProviders.map((provider) => (
              <ProviderCard
                key={provider.id}
                provider={provider}
                onClick={() => router.push(`/provider/${provider.id}`)}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              size="lg"
              variant="outline"
              className="font-heading"
              onClick={() => router.push('/compare')}
            >
              View All Providers
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4 bg-background-subtle" id="how-it-works">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold mb-4">
              Why Choose Woovelt?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We elevate your sending experience with intelligent comparison technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="card-elevated text-center">
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-subtle rounded-lg mb-4">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-heading font-semibold mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-heading font-bold text-primary-foreground mb-4">
            Ready to Save on Your Next Transfer?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Join millions who trust Woovelt to elevate their money transfer experience
          </p>
          <Button size="lg" variant="secondary" className="font-heading text-lg px-8 py-3">
            Start Comparing Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default function HomePage() {
  return <Index />;
}
