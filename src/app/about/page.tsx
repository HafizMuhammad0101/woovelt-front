import React from 'react';
import type { Metadata } from 'next';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Users, Target, Award, Globe, Shield, TrendingUp, Heart, Zap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Woovelt - Our Mission & Values',
  description: 'Learn about Woovelt\'s mission to make international money transfers transparent, affordable, and accessible. Discover our values, team, and commitment to user-first financial services.',
  keywords: [
    'about Woovelt',
    'money transfer mission',
    'financial transparency',
    'international payments',
    'user-first fintech',
    'Woovelt team',
    'financial comparison platform',
    'secure money transfers'
  ],
  openGraph: {
    title: 'About Woovelt - Our Mission & Values',
    description: 'Learn about Woovelt\'s mission to make international money transfers transparent, affordable, and accessible. Discover our values, team, and commitment to user-first financial services.',
    type: 'website',
    images: [
      {
        url: '/android-chrome-512x512.png',
        width: 512,
        height: 512,
        alt: 'Woovelt - About Our Mission',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Woovelt - Our Mission & Values',
    description: 'Learn about Woovelt\'s mission to make international money transfers transparent, affordable, and accessible.',
    images: ['/android-chrome-512x512.png'],
  },
  alternates: {
    canonical: 'https://woovelt.com/about',
  },
};

const AboutUs = () => {
  const values = [
    {
      icon: Shield,
      title: 'Transparency',
      description: 'We believe in complete transparency in all our comparisons and recommendations.',
      color: 'text-blue-600',
    },
    {
      icon: Heart,
      title: 'User-First',
      description: 'Every decision we make is centered around providing the best experience for our users.',
      color: 'text-red-600',
    },
    {
      icon: TrendingUp,
      title: 'Innovation',
      description: 'We continuously innovate to bring you the most advanced comparison tools.',
      color: 'text-green-600',
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'We serve users worldwide, understanding diverse financial needs and regulations.',
      color: 'text-purple-600',
    },
  ];

  const team = [
    {
      name: 'Oswaldmy',
      role: 'CEO & Founder',
      description: 'Visionary leader driving innovation in international money transfers',
      avatar: '👨‍💼',
    },
    {
      name: 'John Doe',
      role: 'CTO',
      description: 'Tech leader specializing in financial data and comparison algorithms',
      avatar: '👨‍💻',
    },
  ];

  const stats = [
    {
      number: '2M+',
      label: 'Happy Users',
      icon: Users,
    },
    {
      number: '50+',
      label: 'Partner Providers',
      icon: Globe,
    },
    {
      number: '180+',
      label: 'Countries Covered',
      icon: Target,
    },
    {
      number: '$2B+',
      label: 'Money Saved',
      icon: Award,
    },
  ];

  return (
    <div className="bg-gradient-subtle">

      {/* Hero Section */}
      <section className="py-12 md:py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-8 bg-gradient-primary bg-clip-text text-transparent">
              About Woovelt
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto mb-12">
              We're on a mission to make international money transfers transparent, affordable, and accessible to everyone around the world.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge className="bg-primary text-primary-foreground text-sm md:text-base px-4 py-2">
                Founded in 2025
              </Badge>
              <Badge className="bg-success text-success-foreground text-sm md:text-base px-4 py-2">
                Trusted by Millions
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-12 md:py-16 px-4">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <Card className="card-elevated">
              <CardContent className="p-8 md:p-12">
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6 text-center">
                  Our Story
                </h2>
                <div className="prose prose-lg max-w-none text-foreground">
                  <p className="text-lg md:text-xl leading-relaxed mb-6">
                    Woovelt was born from a simple frustration: sending money internationally was expensive, complicated, and opaque.
                    Our founders experienced firsthand the hidden fees, poor exchange rates, and lack of transparency that plagued
                    traditional money transfer services.
                  </p>
                  <p className="text-base md:text-lg leading-relaxed mb-6">
                    We realized that while there were many great money transfer providers emerging, people had no easy way to compare
                    them fairly. Banks weren't transparent about their fees, and existing comparison sites were often biased toward
                    certain providers.
                  </p>
                  <p className="text-base md:text-lg leading-relaxed">
                    That's why we built Woovelt - to be the independent, transparent, and comprehensive comparison platform that
                    puts users first. We don't just compare rates; we analyze the total cost, speed, reliability, and user experience
                    across dozens of providers to help you make the best choice for your specific needs.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats - Commented out for now as we're just starting */}
      {/*
      <section className="py-12 md:py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <Card key={index} className="card-elevated text-center">
                <CardContent className="p-6 md:p-8">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-primary-subtle rounded-full flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="h-6 w-6 md:h-8 md:w-8 text-primary" />
                  </div>
                  <div className="text-2xl md:text-3xl font-heading font-bold text-primary mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm md:text-base text-muted-foreground">
                    {stat.label}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      */}

      {/* Our Values */}
      <section className="py-12 md:py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
              Our Values
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              These core principles guide everything we do at Woovelt
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
            {values.map((value, index) => (
              <Card key={index} className="card-elevated">
                <CardContent className="p-6 md:p-8">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 md:w-16 md:h-16 bg-background-subtle rounded-full flex items-center justify-center">
                        <value.icon className={`h-6 w-6 md:h-8 md:w-8 ${value.color}`} />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-heading font-bold mb-3">
                        {value.title}
                      </h3>
                      <p className="text-muted-foreground text-sm md:text-base">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-12 md:py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
              Meet Our Team
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              The passionate people behind Woovelt
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <Card key={index} className="card-elevated text-center">
                <CardContent className="p-6 md:p-8">
                  <div className="text-4xl md:text-5xl mb-4">
                    {member.avatar}
                  </div>
                  <h3 className="text-lg md:text-xl font-heading font-bold mb-2">
                    {member.name}
                  </h3>
                  <div className="text-primary font-medium mb-3 text-sm md:text-base">
                    {member.role}
                  </div>
                  <p className="text-muted-foreground text-xs md:text-sm">
                    {member.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-20 px-4">
        <div className="container mx-auto">
          <Card className="card-elevated bg-primary text-primary-foreground max-w-4xl mx-auto">
            <CardContent className="p-8 md:p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                Ready to Save on Your Next Transfer?
              </h2>
              <p className="text-lg md:text-xl mb-8 opacity-90">
                Join millions of users who trust Woovelt to find the best money transfer rates
              </p>
              <Button size="lg" variant="secondary" className="text-lg px-8 py-4">
                Start Comparing Rates
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default function AboutUsPage() {
  return <AboutUs />;
}
