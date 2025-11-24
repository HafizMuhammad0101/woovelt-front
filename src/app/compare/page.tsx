"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { ProviderCard } from '@/components/ProviderCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { ArrowLeft, Filter, SortAsc, Zap, TrendingUp, Star, Clock, DollarSign, Trophy } from 'lucide-react';

// Mock provider data
const mockProviders = [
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
  {
    id: '4',
    name: 'Paysend',
    logo: 'P',
    rating: 4.4,
    totalReviews: 42000,
    exchangeRate: 1.2435,
    totalFees: 5.00,
    transferTime: '1-3 business days',
    recipientReceives: 1240,
    youSave: 48,
    features: ['Bank transfer', 'Debit card', 'Global account'],
  },
  {
    id: '5',
    name: 'TransferGo',
    logo: 'TG',
    rating: 4.7,
    totalReviews: 35000,
    exchangeRate: 1.2448,
    totalFees: 6.99,
    transferTime: 'Within 30 minutes',
    recipientReceives: 1238,
    youSave: 46,
    features: ['Express delivery', 'Bank transfer', 'Mobile app'],
  },
  {
    id: '6',
    name: 'WorldRemit',
    logo: 'WR',
    rating: 4.5,
    totalReviews: 68000,
    exchangeRate: 1.2442,
    totalFees: 9.99,
    transferTime: '1-2 business days',
    recipientReceives: 1235,
    youSave: 43,
    features: ['Mobile money', 'Cash pickup', 'Bank deposit'],
  },
  {
    id: '7',
    name: 'Remitbee',
    logo: 'RB',
    rating: 4.3,
    totalReviews: 28000,
    exchangeRate: 1.2439,
    totalFees: 7.50,
    transferTime: '2-3 business days',
    recipientReceives: 1236,
    youSave: 44,
    features: ['Bank transfer', 'Cash pickup', 'Interac e-Transfer'],
  },
  {
    id: '8',
    name: 'Instarem',
    logo: 'I',
    rating: 4.6,
    totalReviews: 52000,
    exchangeRate: 1.2450,
    totalFees: 8.99,
    transferTime: '1-2 business days',
    recipientReceives: 1237,
    youSave: 45,
    features: ['Bank transfer', 'Digital wallet', 'Express delivery'],
  },
  {
    id: '9',
    name: 'Sendwave',
    logo: 'S',
    rating: 4.4,
    totalReviews: 31000,
    exchangeRate: 1.2445,
    totalFees: 0.00,
    transferTime: 'Within minutes',
    recipientReceives: 1245,
    youSave: 53,
    features: ['Mobile money', 'No fees', 'Instant transfer'],
  },
  {
    id: '3',
    name: 'Western Union',
    logo: 'WU',
    rating: 4.2,
    totalReviews: 156000,
    exchangeRate: 1.2398,
    totalFees: 18.00,
    transferTime: 'Within minutes',
    recipientReceives: 1222,
    youSave: 30,
    features: ['Cash pickup', 'Mobile wallet', 'Bank transfer'],
  },
  {
    id: '10',
    name: 'MoneyGram',
    logo: 'MG',
    rating: 4.1,
    totalReviews: 67000,
    exchangeRate: 1.2385,
    totalFees: 22.50,
    transferTime: '1-3 business days',
    recipientReceives: 1216,
    youSave: 24,
    features: ['Cash pickup', 'Bank transfer', 'Mobile app'],
  },
  {
    id: '11',
    name: 'Xoom',
    logo: 'X',
    rating: 4.4,
    totalReviews: 45000,
    exchangeRate: 1.2428,
    totalFees: 15.99,
    transferTime: 'Within hours',
    recipientReceives: 1228,
    youSave: 35,
    features: ['PayPal account', 'Bank transfer', 'Cash pickup'],
  },
  {
    id: '12',
    name: 'Payoneer',
    logo: 'P',
    rating: 4.5,
    totalReviews: 38000,
    exchangeRate: 1.2440,
    totalFees: 12.99,
    transferTime: '1-2 business days',
    recipientReceives: 1233,
    youSave: 42,
    features: ['Global payment solution', 'Flexible payout options', 'Bank transfer', 'Mobile app', 'Real-time rates', 'Global coverage', '24/7 support'],
  },
];

function ComparePageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [providers, setProviders] = useState(mockProviders);
  const [filteredProviders, setFilteredProviders] = useState(mockProviders);
  const [sortBy, setSortBy] = useState('best-value');
  const [activeFilters, setActiveFilters] = useState({
    mostReceived: true,
    fastestDelivery: false,
    noFee: false,
    bestRated: false,
    showTrendCharts: false,
    enableSmartSend: false,
  });
  const [isLoading, setIsLoading] = useState(true);

  const amount = searchParams.get('amount') || '1000';
  const fromCountry = searchParams.get('from') || 'US';
  const toCountry = searchParams.get('to') || 'IN';

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Filter and sort providers
  useEffect(() => {
    let filtered = [...mockProviders];

    // Apply active filters
    if (activeFilters.mostReceived) {
      filtered = filtered.filter(p => p.youSave >= 35);
    }
    if (activeFilters.fastestDelivery) {
      filtered = filtered.filter(p => p.transferTime.includes('minutes') || p.transferTime.includes('hours'));
    }
    if (activeFilters.noFee) {
      filtered = filtered.filter(p => p.totalFees <= 10);
    }
    if (activeFilters.bestRated) {
      filtered = filtered.filter(p => p.rating >= 4.5);
    }

    // Sort providers
    const sorted = filtered.sort((a, b) => {
      switch (sortBy) {
        case 'best-value':
          return b.youSave - a.youSave;
        case 'lowest-fees':
          return a.totalFees - b.totalFees;
        case 'fastest':
          return a.transferTime.includes('minutes') ? -1 : 1;
        case 'highest-rated':
          return b.rating - a.rating;
        default:
          return 0;
      }
    });

    setFilteredProviders(sorted);
  }, [activeFilters, sortBy]);

  const toggleFilter = (filterKey: keyof typeof activeFilters) => {
    setActiveFilters(prev => ({
      ...prev,
      [filterKey]: !prev[filterKey]
    }));
  };

  const totalSavings = filteredProviders.reduce((sum, provider) => sum + provider.youSave, 0);
  const avgSavings = filteredProviders.length > 0 ? Math.round(totalSavings / filteredProviders.length) : 0;

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <div className="bg-card border-b border-card-border">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <Button variant="ghost" onClick={() => router.push('/')} className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Calculator
            </Button>
            <Badge variant="secondary" className="font-medium">
              {filteredProviders.length} providers found
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h1 className="text-3xl font-heading font-bold mb-2">
                Transfer ${Number(amount).toLocaleString()}
              </h1>
              <p className="text-muted-foreground">From {fromCountry} to {toCountry}</p>
            </div>

            <Card className="card-elevated">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp className="h-4 w-4 text-success" />
                  <span className="text-sm font-medium">Average Savings</span>
                </div>
                <div className="text-2xl font-heading font-bold text-success">
                  ${avgSavings}
                </div>
                <p className="text-xs text-muted-foreground">vs. traditional banks</p>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-1">
                  <Zap className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">Fastest Option</span>
                </div>
                <div className="text-2xl font-heading font-bold text-primary">
                  Minutes
                </div>
                <p className="text-xs text-muted-foreground">with express delivery</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Filter Tags */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="flex flex-wrap justify-center gap-3">
            <Button
              variant={activeFilters.mostReceived ? "default" : "outline"}
              size="sm"
              onClick={() => toggleFilter('mostReceived')}
              className="flex items-center gap-2"
            >
              <Trophy className="h-4 w-4" />
              Most Received
            </Button>
            <Button
              variant={activeFilters.fastestDelivery ? "default" : "outline"}
              size="sm"
              onClick={() => toggleFilter('fastestDelivery')}
              className="flex items-center gap-2"
            >
              <Zap className="h-4 w-4" />
              Fastest Delivery
            </Button>
            <Button
              variant={activeFilters.noFee ? "default" : "outline"}
              size="sm"
              onClick={() => toggleFilter('noFee')}
              className="flex items-center gap-2"
            >
              <DollarSign className="h-4 w-4" />
              No-Fee Transfers
            </Button>
            <Button
              variant={activeFilters.bestRated ? "default" : "outline"}
              size="sm"
              onClick={() => toggleFilter('bestRated')}
              className="flex items-center gap-2"
            >
              <Star className="h-4 w-4" />
              Best Rated
            </Button>
            <Button
              variant={activeFilters.showTrendCharts ? "default" : "outline"}
              size="sm"
              onClick={() => toggleFilter('showTrendCharts')}
              className="flex items-center gap-2"
            >
              <TrendingUp className="h-4 w-4" />
              Show Trend Charts
            </Button>
            <Button
              variant={activeFilters.enableSmartSend ? "default" : "outline"}
              size="sm"
              onClick={() => toggleFilter('enableSmartSend')}
              className="flex items-center gap-2"
            >
              Enable Smart Send
            </Button>
          </div>
        </div>

        {/* Sorting Options */}
        <div className="mb-8">
          <Card className="card-elevated">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium">Sort by:</span>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-auto">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-popover">
                    <SelectItem value="best-value">Best Value</SelectItem>
                    <SelectItem value="lowest-fees">Lowest Fees</SelectItem>
                    <SelectItem value="fastest">Fastest Transfer</SelectItem>
                    <SelectItem value="highest-rated">Highest Rated</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Loading State */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent mb-4" />
            <h3 className="text-xl font-heading font-semibold mb-2">Finding Best Providers</h3>
            <p className="text-muted-foreground">Comparing rates and fees across all platforms...</p>
          </div>
        ) : (
          /* Provider Results */
          <div className="space-y-6">
            {filteredProviders.length > 0 ? (
              <>
                {filteredProviders.map((provider, index) => (
                  <div key={provider.id} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                    <ProviderCard
                      provider={provider}
                      onClick={() => router.push(`/provider/${provider.id}?amount=${amount}&from=${fromCountry}&to=${toCountry}`)}
                    />
                  </div>
                ))}

                {/* Load More */}
                <div className="text-center mt-8">
                  <Button variant="outline" size="lg">
                    Load More Providers
                  </Button>
                </div>
              </>
            ) : (
              <Card className="card-elevated text-center py-12">
                <CardContent>
                  <div className="mb-4">
                    <Filter className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-xl font-heading font-semibold mb-2">No Providers Found</h3>
                    <p className="text-muted-foreground">
                      Try adjusting your filters to see more results.
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => setActiveFilters({
                      mostReceived: true,
                      fastestDelivery: false,
                      noFee: false,
                      bestRated: false,
                      showTrendCharts: false,
                      enableSmartSend: false,
                    })}
                  >
                    Reset Filters
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function ComparePageLoading() {
  return (
    <div className="min-h-screen bg-gradient-subtle flex items-center justify-center">
      <Card className="card-elevated max-w-md mx-auto">
        <CardContent className="p-6 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent mb-4 mx-auto" />
          <h2 className="text-xl font-heading font-bold mb-2">Loading Comparison</h2>
          <p className="text-muted-foreground">Please wait while we load the provider comparison...</p>
        </CardContent>
      </Card>
    </div>
  );
}

export default function ComparePage() {
  return (
    <Suspense fallback={<ComparePageLoading />}>
      <ComparePageContent />
    </Suspense>
  );
}
