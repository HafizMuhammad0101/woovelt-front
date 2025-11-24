import React from 'react';
import type { Metadata } from 'next';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Calculator, GitCompare, CheckCircle, Send, Shield, Clock, Star } from 'lucide-react';

export const metadata: Metadata = {
  title: 'How Woovelt Works - Simple Money Transfer Comparison',
  description: 'Learn how Woovelt makes comparing international money transfer services easy. Our 4-step process helps you find the best rates, lowest fees, and most reliable providers in minutes.',
  keywords: [
    'how Woovelt works',
    'money transfer comparison',
    'compare exchange rates',
    'international transfer guide',
    'save on transfer fees',
    'money transfer process',
    'find best rates',
    'transparent fees'
  ],
  openGraph: {
    title: 'How Woovelt Works - Simple Money Transfer Comparison',
    description: 'Learn how Woovelt makes comparing international money transfer services easy. Our 4-step process helps you find the best rates, lowest fees, and most reliable providers in minutes.',
    type: 'website',
    images: [
      {
        url: '/android-chrome-512x512.png',
        width: 512,
        height: 512,
        alt: 'How Woovelt Works - Money Transfer Comparison Process',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Woovelt Works - Simple Money Transfer Comparison',
    description: 'Learn how Woovelt makes comparing international money transfer services easy. Our 4-step process helps you find the best rates.',
    images: ['/android-chrome-512x512.png'],
  },
  alternates: {
    canonical: 'https://woovelt.com/how-it-works',
  },
};

export default function HowItWorksPage() {
  const steps = [
    {
      number: 1,
      title: 'Enter Your Transfer Details',
      description: 'Tell us how much you want to send and where you\'re sending it to. Our intelligent calculator will prepare a comprehensive comparison.',
      icon: Calculator,
      color: 'bg-blue-50 text-blue-600',
      features: [
        'Enter amount and destination',
        'Select preferred payment method',
        'Choose delivery options',
      ],
    },
    {
      number: 2,
      title: 'Compare Real-Time Rates',
      description: 'We instantly compare rates from 50+ trusted providers, showing you exactly what you\'ll pay and what your recipient will receive.',
      icon: GitCompare,
      color: 'bg-green-50 text-green-600',
      features: [
        'Real-time rate comparison',
        'Transparent fee breakdown',
        'Total cost calculation',
      ],
    },
    {
      number: 3,
      title: 'Review Provider Details',
      description: 'Dive deep into provider profiles, customer reviews, and regulatory compliance to make an informed decision.',
      icon: CheckCircle,
      color: 'bg-purple-50 text-purple-600',
      features: [
        'Detailed provider profiles',
        'Verified customer reviews',
        'Security certifications',
      ],
    },
    {
      number: 4,
      title: 'Complete Your Transfer',
      description: 'Click through to your chosen provider with exclusive rates and offers available only through Woovelt.',
      icon: Send,
      color: 'bg-orange-50 text-orange-600',
      features: [
        'Exclusive rates & offers',
        'Seamless provider transition',
        'Ongoing transfer tracking',
      ],
    },
  ];

  const benefits = [
    {
      icon: Shield,
      title: 'Safe & Secure',
      description: 'All our partner providers are regulated and licensed in their respective countries.',
    },
    {
      icon: Clock,
      title: 'Save Time',
      description: 'Compare dozens of providers in seconds instead of visiting multiple websites.',
    },
    {
      icon: Star,
      title: 'Best Rates',
      description: 'Access exclusive rates and promotional offers not available elsewhere.',
    },
  ];

  return (
    <div className="bg-gradient-subtle">

      {/* Hero Section */}
      <section className="py-12 md:py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-8 md:mb-12">
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
              How Woovelt Works
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto mb-8">
              Discover how easy it is to find the best money transfer rates and save on your international transfers
            </p>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-12 md:py-16 px-4">
        <div className="container mx-auto">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 gap-8 md:gap-12">
              {steps.map((step, index) => (
                <div key={step.number} className="relative">
                  <Card className="card-elevated">
                    <CardContent className="p-6 md:p-8">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-center">
                        <div className={`order-2 lg:order-1 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                          <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-12 md:w-16 md:h-16 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-heading font-bold text-lg md:text-xl">
                              {step.number}
                            </div>
                            <div className={`w-12 h-12 md:w-16 md:h-16 ${step.color} rounded-full flex items-center justify-center`}>
                              <step.icon className="h-6 w-6 md:h-8 md:w-8" />
                            </div>
                          </div>

                          <h3 className="text-2xl md:text-3xl font-heading font-bold mb-4">
                            {step.title}
                          </h3>

                          <p className="text-muted-foreground text-base md:text-lg mb-6">
                            {step.description}
                          </p>

                          <div className="space-y-2">
                            {step.features.map((feature, featureIndex) => (
                              <div key={featureIndex} className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 md:h-5 md:w-5 text-success flex-shrink-0" />
                                <span className="text-sm md:text-base">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className={`order-1 lg:order-2 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                          <div className="bg-background-subtle rounded-lg p-6 md:p-8 text-center">
                            <div className="text-6xl md:text-8xl mb-4">
                              {step.number === 1 ? '💰' :
                               step.number === 2 ? '⚖️' :
                               step.number === 3 ? '🔍' : '🚀'}
                            </div>
                            <Badge className="bg-primary text-primary-foreground text-sm md:text-base px-4 py-2">
                              Step {step.number}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Connector */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute -bottom-10 left-1/2 transform -translate-x-1/2">
                      <ArrowRight className="h-8 w-8 text-primary rotate-90" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-12 md:py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
              Why Choose Woovelt?
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              We're committed to making international money transfers transparent and affordable
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto">
            {benefits.map((benefit, index) => (
              <Card key={index} className="card-elevated text-center">
                <CardContent className="p-6 md:p-8">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-primary-subtle rounded-full flex items-center justify-center mx-auto mb-4">
                    <benefit.icon className="h-8 w-8 md:h-10 md:w-10 text-primary" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-heading font-bold mb-4">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground text-sm md:text-base">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      {/* <section className="py-12 md:py-20 px-4">
        <div className="container mx-auto">
          <Card className="card-elevated bg-primary text-primary-foreground max-w-4xl mx-auto">
            <CardContent className="p-8 md:p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                Ready to Start Saving?
              </h2>
              <p className="text-lg md:text-xl mb-8 opacity-90">
                Join millions who use Woovelt to find the best money transfer rates
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" className="text-lg px-8 py-4">
                  Compare Rates Now
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8 py-4 border-primary-foreground text-muted-foreground hover:bg-primary-foreground hover:text-primary">
                  Learn More
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section> */}
    </div>
  );
}
