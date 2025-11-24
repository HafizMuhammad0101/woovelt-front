"use client";

import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  ArrowLeft,
  Star,
  Shield,
  CreditCard,
  Users,
  Globe,
  CheckCircle,
  TrendingUp,
  Zap,
  Clock,
  Loader2
} from 'lucide-react';
import providersService from '@/services/providers.service';
import exchangeRateService from '@/services/exchangeRate.service';

interface PaymentOption {
  id?: number;
  payInMethod: string;
  payoutMethod: string;
  sourceCurrency: string;
  targetCurrency: string;
  exchangeRate?: number;
  providerFee?: number;
  payInFee?: number;
  payoutFee?: number;
  totalFee?: number;
  estimatedDeliveryTime?: string;
}

interface Provider {
  provider_id: number | string;
  name: string;
  paymentOptions?: PaymentOption[];
  createdAt?: string;
  updatedAt?: string;
}

// Default data for Wise (since it's not in the database)
const wiseProviderData = {
  id: 'wise',
  name: 'Wise',
  logo: 'W',
  description: 'The fastest, cheapest way to send money internationally',
  rating: 4.8,
  totalReviews: 125000,
  trustpilotScore: 4.6,
  foundedYear: 2011,
  headquarters: 'London, UK',
  exchangeRate: 1.2453,
  totalFees: 8.50,
  transferTime: '1-2 business days',
  recipientReceives: 1237,
  youSave: 45,
  features: [
    'Real exchange rate with no markup',
    'Multi-currency account',
    'Debit card available',
    'API for businesses',
    '24/7 customer support',
    'Regulated by FCA'
  ],
  paymentMethods: ['Bank transfer', 'Debit card', 'Credit card', 'Apple Pay', 'Google Pay'],
  deliveryMethods: ['Bank deposit', 'Mobile wallet', 'Cash pickup'],
  supportedCountries: 80,
  monthlyVolume: '$8.5B',
  certifications: ['FCA Regulated', 'PCI DSS Compliant', 'ISO 27001'],
  url: 'https://wise.prf.hn/click/camref:1110lkRvv',
};

export default function ProviderPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const id = params?.id as string;

  const [provider, setProvider] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const amount = searchParams?.get('amount') || '1000';
  const fromCountry = searchParams?.get('from') || 'US';
  const toCountry = searchParams?.get('to') || 'IN';

  useEffect(() => {
    const fetchProvider = async () => {
      setLoading(true);
      setError(null);

      try {
        // Handle Wise provider (special case) - fetch from exchange rate API
        if (id === 'wise') {
          const { getCurrencyCode } = await import('@/utils/currencyMapper');
          const sourceAmount = parseFloat(amount) || 100;
          const sourceCurrency = searchParams?.get('from') ? 
            getCurrencyCode(searchParams.get('from') || 'US') : 'USD';
          const targetCurrency = searchParams?.get('to') ? 
            getCurrencyCode(searchParams.get('to') || 'IN') : 'INR';

          try {
            const exchangeResponse = await exchangeRateService.fetchLiveExchangeRate({
              sourceCurrency,
              targetCurrency,
              sourceAmount,
            });

            if (exchangeResponse.success && exchangeResponse.data?.wise) {
              const wiseData = exchangeResponse.data.wise;
              const firstPaymentOption = wiseData.paymentOptions?.[0];

              // Transform Wise payment options to match the expected format
              const transformedPaymentOptions = (wiseData.paymentOptions || []).map((po: any) => ({
                id: undefined,
                payInMethod: po.payIn,
                payoutMethod: po.payOut,
                sourceCurrency: po.sourceCurrency || wiseData.sourceCurrency,
                targetCurrency: po.targetCurrency || wiseData.targetCurrency,
                exchangeRate: po.targetAmount && po.sourceAmount ? po.targetAmount / po.sourceAmount : null,
                providerFee: po.fee?.transferwise || 0,
                payInFee: po.fee?.payIn || 0,
                payoutFee: 0, // Wise doesn't have payoutFee in their response
                totalFee: po.fee?.total || 0,
                estimatedDeliveryTime: po.formattedEstimatedDelivery || null,
                // Keep original Wise data for reference
                _wiseData: po,
              }));

              const transformedProvider = {
                id: 'wise',
                name: 'Wise',
                logo: 'W',
                description: 'The fastest, cheapest way to send money internationally',
                rating: 4.8,
                totalReviews: 125000,
                trustpilotScore: 4.6,
                foundedYear: 2011,
                headquarters: 'London, UK',
                exchangeRate: wiseData.rate || (firstPaymentOption && firstPaymentOption.targetAmount && firstPaymentOption.sourceAmount 
                  ? firstPaymentOption.targetAmount / firstPaymentOption.sourceAmount 
                  : null),
                totalFees: firstPaymentOption?.fee?.total || 0,
                transferTime: firstPaymentOption?.formattedEstimatedDelivery || 'N/A',
                recipientReceives: firstPaymentOption?.targetAmount || 0,
                youSave: 45,
                features: [
                  'Real exchange rate with no markup',
                  'Multi-currency account',
                  'Debit card available',
                  'API for businesses',
                  '24/7 customer support',
                  'Regulated by FCA'
                ],
                paymentMethods: wiseData.paymentOptions
                  ? [...new Set(wiseData.paymentOptions.map((po: any) => 
                      po.payIn.replace(/_/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())
                    ))]
                  : ['Bank transfer', 'Debit card', 'Credit card', 'Apple Pay', 'Google Pay'],
                deliveryMethods: wiseData.paymentOptions
                  ? [...new Set(wiseData.paymentOptions.map((po: any) => 
                      po.payOut.replace(/_/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())
                    ))]
                  : ['Bank deposit', 'Mobile wallet', 'Cash pickup'],
                supportedCountries: 80,
                monthlyVolume: '$8.5B',
                certifications: ['FCA Regulated', 'PCI DSS Compliant', 'ISO 27001'],
                url: 'https://wise.prf.hn/click/camref:1110lkRvv',
                paymentOptions: transformedPaymentOptions,
                sourceAmount: wiseData.sourceAmount,
                sourceCurrency: wiseData.sourceCurrency,
                targetCurrency: wiseData.targetCurrency,
                rate: wiseData.rate,
              };

              setProvider(transformedProvider);
            } else {
              // Fallback to default Wise data if API fails
              setProvider(wiseProviderData);
            }
          } catch (err) {
            console.error('Error fetching Wise data:', err);
            // Fallback to default Wise data if API fails
            setProvider(wiseProviderData);
          }
          setLoading(false);
          return;
        }

        // Fetch real provider from API
        const response = await providersService.getProviderById(id, true);
        
        if (response.success && response.data) {
          const apiProvider = response.data;
          
          // Transform API data to match the page structure
          const firstPaymentOption = apiProvider.paymentOptions?.[0];
          
          const transformedProvider = {
            id: apiProvider.provider_id,
            name: apiProvider.name,
            logo: apiProvider.name.charAt(0).toUpperCase(),
            description: `${apiProvider.name} - International money transfer service`,
            rating: 4.5, // Default rating (can be added to API later)
            totalReviews: 0, // Default (can be added to API later)
            trustpilotScore: 4.5,
            foundedYear: apiProvider.founded_in || null,
            headquarters: null,
            exchangeRate: firstPaymentOption?.exchangeRate || null,
            totalFees: firstPaymentOption?.totalFee || 0,
            transferTime: firstPaymentOption?.estimatedDeliveryTime || 'N/A',
            recipientReceives: 0, // Will be calculated if needed
            youSave: 0,
            features: apiProvider.features && apiProvider.features.length > 0 
              ? apiProvider.features 
              : [
                  'Secure money transfers',
                  'Multiple payment options',
                  'Competitive exchange rates',
                  'Fast delivery',
                ],
            paymentMethods: apiProvider.paymentOptions
              ? [...new Set(apiProvider.paymentOptions.map((po: PaymentOption) => 
                  po.payInMethod.replace(/_/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())
                ))]
              : [],
            deliveryMethods: apiProvider.paymentOptions
              ? [...new Set(apiProvider.paymentOptions.map((po: PaymentOption) => 
                  po.payoutMethod.replace(/_/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())
                ))]
              : [],
            supportedCountries: 0,
            monthlyVolume: apiProvider.monthly_volume || 'N/A',
            certifications: ['Licensed Money Transmitter'],
            url: apiProvider.link || '#',
            paymentOptions: apiProvider.paymentOptions || [],
            createdAt: apiProvider.createdAt,
            updatedAt: apiProvider.updatedAt,
          };

          setProvider(transformedProvider);
        } else {
          setError('Provider not found');
        }
      } catch (err: any) {
        console.error('Error fetching provider:', err);
        setError(err.response?.data?.message || 'Failed to load provider');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProvider();
    }
  }, [id, searchParams]);

  const reviews = [
    {
      id: 1,
      author: 'Sarah M.',
      rating: 5,
      date: '2 days ago',
      comment: 'Fast and reliable service. The exchange rate was exactly as promised.',
      verified: true,
      transferAmount: '2,500',
      corridor: 'UK → India'
    },
    {
      id: 2,
      author: 'David L.',
      rating: 4,
      date: '1 week ago',
      comment: 'Great rates but customer service took a while to respond.',
      verified: true,
      transferAmount: '1,200',
      corridor: 'US → Philippines'
    },
    {
      id: 3,
      author: 'Maria R.',
      rating: 5,
      date: '2 weeks ago',
      comment: 'Been using for 3 years. Always reliable and transparent.',
      verified: true,
      transferAmount: '800',
      corridor: 'Canada → Mexico'
    }
  ];

  const ratingBreakdown = [
    { stars: 5, percentage: 72 },
    { stars: 4, percentage: 18 },
    { stars: 3, percentage: 6 },
    { stars: 2, percentage: 3 },
    { stars: 1, percentage: 1 },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-subtle flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading provider details...</p>
        </div>
      </div>
    );
  }

  if (error || !provider) {
    return (
      <div className="min-h-screen bg-gradient-subtle flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-heading font-bold mb-4">Provider Not Found</h1>
          <p className="text-muted-foreground mb-6">{error || 'The requested provider could not be found.'}</p>
          <Button asChild>
            <Link href="/exchange-rates">Back to Exchange Rates</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <div className="bg-card border-b border-card-border">
        <div className="container mx-auto px-4 py-4 md:py-6">
          <div className="mb-4">
            <Link
              href="/exchange-rates"
              className="inline-flex items-center gap-2 text-sm md:text-base text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Exchange Rates
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Provider Info */}
            <div className="lg:col-span-2">
              <div className="flex items-start gap-3 md:gap-4 mb-4 md:mb-6">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-background-subtle rounded-xl flex items-center justify-center border text-xl md:text-2xl font-bold text-primary flex-shrink-0">
                  {provider.logo}
                </div>
                <div className="flex-1 min-w-0">
                  <h1 className="text-2xl md:text-3xl font-heading font-bold mb-2">{provider.name}</h1>
                  <p className="text-muted-foreground mb-3 md:mb-4 text-sm md:text-base">{provider.description}</p>

                  <div className="flex flex-wrap gap-2 md:gap-4 mb-3 md:mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 md:h-4 md:w-4 fill-current text-warning" />
                      <span className="font-medium text-sm md:text-base">{provider.rating}</span>
                      <span className="text-muted-foreground text-xs md:text-sm">({provider.totalReviews.toLocaleString()} reviews)</span>
                    </div>
                    {provider.certifications && provider.certifications.length > 0 && (
                      <div className="flex items-center gap-1">
                        <Shield className="h-3 w-3 md:h-4 md:w-4 text-success" />
                        <span className="text-xs md:text-sm">{provider.certifications[0]}</span>
                      </div>
                    )}
                    {provider.supportedCountries > 0 && (
                      <div className="flex items-center gap-1">
                        <Globe className="h-3 w-3 md:h-4 md:w-4 text-primary" />
                        <span className="text-xs md:text-sm">{provider.supportedCountries} countries</span>
                      </div>
                    )}
                    {provider.updatedAt && (
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3 md:h-4 md:w-4 text-muted-foreground" />
                        <span className="text-xs md:text-sm text-muted-foreground">
                          Updated {new Date(provider.updatedAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                    )}
                  </div>

                  {provider.certifications && provider.certifications.length > 0 && (
                    <div className="flex flex-wrap gap-1 md:gap-2">
                      {provider.certifications.map((cert: string) => (
                        <Badge key={cert} variant="secondary" className="text-xs px-2 py-1">
                          {cert}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Transfer Summary */}
            <div>
              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle className="text-base md:text-lg">Your Transfer</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 md:space-y-4">
                  {provider.paymentOptions && provider.paymentOptions.length > 0 ? (
                    <>
                      <div className="text-center p-3 md:p-4 bg-success-subtle rounded-lg">
                        <div className="text-2xl md:text-3xl font-heading font-bold text-success mb-1">
                          {provider.recipientReceives > 0 
                            ? new Intl.NumberFormat('en-US', {
                                style: 'currency',
                                currency: provider.targetCurrency || 'USD',
                                minimumFractionDigits: 0,
                                maximumFractionDigits: 2,
                              }).format(provider.recipientReceives)
                            : provider.exchangeRate 
                              ? new Intl.NumberFormat('en-US', {
                                  style: 'currency',
                                  currency: provider.targetCurrency || 'USD',
                                  minimumFractionDigits: 0,
                                  maximumFractionDigits: 2,
                                }).format((Number(amount) * (provider.exchangeRate || 1)) - (provider.totalFees || 0))
                              : '—'
                          }
                        </div>
                        <div className="text-xs md:text-sm text-success">Recipient receives</div>
                      </div>

                      <div className="space-y-2 md:space-y-3">
                        <div className="flex justify-between text-sm md:text-base">
                          <span className="text-muted-foreground">You send</span>
                          <span className="font-medium">
                            {new Intl.NumberFormat('en-US', {
                              style: 'currency',
                              currency: provider.sourceCurrency || 'USD',
                              minimumFractionDigits: 0,
                              maximumFractionDigits: 2,
                            }).format(provider.sourceAmount || Number(amount))}
                          </span>
                        </div>
                        {provider.exchangeRate && (
                          <div className="flex justify-between text-sm md:text-base">
                            <span className="text-muted-foreground">Exchange rate</span>
                            <span className="font-medium">
                              {new Intl.NumberFormat('en-US', {
                                minimumFractionDigits: 0,
                                maximumFractionDigits: 2,
                              }).format(Number(provider.exchangeRate))}
                            </span>
                          </div>
                        )}
                        {provider.totalFees > 0 && (
                          <div className="flex justify-between text-sm md:text-base">
                            <span className="text-muted-foreground">Total fees</span>
                            <span className="font-medium">
                              {new Intl.NumberFormat('en-US', {
                                style: 'currency',
                                currency: provider.sourceCurrency || 'USD',
                                minimumFractionDigits: 0,
                                maximumFractionDigits: 2,
                              }).format(provider.totalFees)}
                            </span>
                          </div>
                        )}
                        {provider.transferTime && (
                          <div className="flex justify-between text-sm md:text-base">
                            <span className="text-muted-foreground">Transfer time</span>
                            <span className="font-medium">{provider.transferTime}</span>
                          </div>
                        )}
                      </div>
                    </>
                  ) : (
                    <div className="text-center p-4 text-muted-foreground">
                      <p className="text-sm">No payment options available</p>
                    </div>
                  )}

                  {provider.url && provider.url !== '#' && (
                    <Button 
                      className="w-full btn-success text-sm md:text-base" 
                      size="lg"
                      onClick={async () => {
                        // Increment link count (fire and forget, don't block navigation)
                        if (provider.id && provider.id !== 'wise') {
                          try {
                            await providersService.incrementLinkCount(provider.id);
                          } catch (error) {
                            // Silently fail - don't block navigation
                            console.error('Error incrementing link count:', error);
                          }
                        }
                        // Open link in new tab
                        window.open(provider.url, '_blank', 'noopener,noreferrer');
                      }}
                    >
                      Start Transfer
                    </Button>
                  )}

                  <p className="text-xs text-muted-foreground text-center">
                    Secure & regulated • No hidden fees
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6 md:py-8">
        <Tabs defaultValue="overview" className="space-y-4 md:space-y-6">
          <TabsList className="grid w-full grid-cols-3 text-xs md:text-sm">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="fees">Fees & Rates</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4 md:space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
              {/* Key Features */}
              <div className="lg:col-span-2">
                <Card className="card-elevated">
                  <CardHeader>
                    <CardTitle className="text-lg md:text-xl">Key Features</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-3 md:gap-4">
                      {provider.features && provider.features.length > 0 ? (
                        provider.features.map((feature: string, index: number) => (
                          <div key={index} className="flex items-center gap-2 md:gap-3">
                            <CheckCircle className="h-4 w-4 md:h-5 md:w-5 text-success flex-shrink-0" />
                            <span className="text-sm md:text-base">{feature}</span>
                          </div>
                        ))
                      ) : (
                        <p className="text-muted-foreground text-sm">No features listed</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Stats */}
              <div className="space-y-3 md:space-y-4">
                {provider.monthlyVolume && (
                  <Card className="card-elevated">
                    <CardContent className="p-3 md:p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="h-3 w-3 md:h-4 md:w-4 text-primary" />
                        <span className="text-xs md:text-sm font-medium">Monthly Volume</span>
                      </div>
                      <div className="text-xl md:text-2xl font-heading font-bold">{provider.monthlyVolume}</div>
                    </CardContent>
                  </Card>
                )}

                {provider.foundedYear && (
                  <Card className="card-elevated">
                    <CardContent className="p-3 md:p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Users className="h-3 w-3 md:h-4 md:w-4 text-primary" />
                        <span className="text-xs md:text-sm font-medium">Founded</span>
                      </div>
                      <div className="text-xl md:text-2xl font-heading font-bold">{provider.foundedYear}</div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>

            {/* Payment & Delivery Methods */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base md:text-lg">
                    <CreditCard className="h-4 w-4 md:h-5 md:w-5" />
                    Payment Methods
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {provider.paymentMethods && provider.paymentMethods.length > 0 ? (
                    <div className="space-y-2">
                      {provider.paymentMethods.map((method: string) => (
                        <div key={method} className="flex items-center gap-2">
                          <CheckCircle className="h-3 w-3 md:h-4 md:w-4 text-success" />
                          <span className="text-sm md:text-base">{method}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-sm">No payment methods listed</p>
                  )}
                </CardContent>
              </Card>

              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base md:text-lg">
                    <Zap className="h-4 w-4 md:h-5 md:w-5" />
                    Delivery Options
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {provider.deliveryMethods && provider.deliveryMethods.length > 0 ? (
                    <div className="space-y-2">
                      {provider.deliveryMethods.map((method: string) => (
                        <div key={method} className="flex items-center gap-2">
                          <CheckCircle className="h-3 w-3 md:h-4 md:w-4 text-success" />
                          <span className="text-sm md:text-base">{method}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-sm">No delivery options listed</p>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Payment Options Details */}
            {provider.paymentOptions && provider.paymentOptions.length > 0 && (
              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle className="text-lg md:text-xl">
                    Payment Options ({provider.paymentOptions.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {provider.paymentOptions.map((option: PaymentOption, index: number) => (
                    <Card key={option.id || index} className="border-2">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">
                          Payment Option {index + 1}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <span className="text-xs text-muted-foreground">Pay In Method</span>
                            <p className="font-medium">{option.payInMethod.replace(/_/g, ' ')}</p>
                          </div>
                          <div className="space-y-1">
                            <span className="text-xs text-muted-foreground">Pay Out Method</span>
                            <p className="font-medium">{option.payoutMethod.replace(/_/g, ' ')}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <span className="text-xs text-muted-foreground">Source Currency</span>
                            <p className="font-medium">{option.sourceCurrency}</p>
                          </div>
                          <div className="space-y-1">
                            <span className="text-xs text-muted-foreground">Target Currency</span>
                            <p className="font-medium">{option.targetCurrency}</p>
                          </div>
                        </div>

                        {option.exchangeRate && (
                          <div className="space-y-1">
                            <span className="text-xs text-muted-foreground">Exchange Rate</span>
                            <p className="font-medium">
                              {new Intl.NumberFormat('en-US', {
                                minimumFractionDigits: 0,
                                maximumFractionDigits: 2,
                              }).format(Number(option.exchangeRate))}
                            </p>
                          </div>
                        )}

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2 border-t">
                          <div className="space-y-1">
                            <span className="text-xs text-muted-foreground">Provider Fee</span>
                            <p className="font-medium">
                              {new Intl.NumberFormat('en-US', {
                                style: 'currency',
                                currency: option.sourceCurrency || 'USD',
                                minimumFractionDigits: 0,
                                maximumFractionDigits: 2,
                              }).format(option.providerFee || 0)}
                            </p>
                          </div>
                          <div className="space-y-1">
                            <span className="text-xs text-muted-foreground">Pay In Fee</span>
                            <p className="font-medium">
                              {new Intl.NumberFormat('en-US', {
                                style: 'currency',
                                currency: option.sourceCurrency || 'USD',
                                minimumFractionDigits: 0,
                                maximumFractionDigits: 2,
                              }).format(option.payInFee || 0)}
                            </p>
                          </div>
                          <div className="space-y-1">
                            <span className="text-xs text-muted-foreground">Payout Fee</span>
                            <p className="font-medium">
                              {new Intl.NumberFormat('en-US', {
                                style: 'currency',
                                currency: option.sourceCurrency || 'USD',
                                minimumFractionDigits: 0,
                                maximumFractionDigits: 2,
                              }).format(option.payoutFee || 0)}
                            </p>
                          </div>
                          <div className="space-y-1">
                            <span className="text-xs text-muted-foreground">Total Fee</span>
                            <p className="font-medium">
                              {new Intl.NumberFormat('en-US', {
                                style: 'currency',
                                currency: option.sourceCurrency || 'USD',
                                minimumFractionDigits: 0,
                                maximumFractionDigits: 2,
                              }).format(option.totalFee || 0)}
                            </p>
                          </div>
                        </div>

                        {option.estimatedDeliveryTime && (
                          <div className="space-y-1">
                            <span className="text-xs text-muted-foreground">Estimated Delivery</span>
                            <p className="font-medium">{option.estimatedDeliveryTime}</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="reviews" className="space-y-4 md:space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
              {/* Rating Overview */}
              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle className="text-lg md:text-xl">Customer Reviews</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 md:space-y-4">
                  <div className="text-center">
                    <div className="text-3xl md:text-4xl font-heading font-bold mb-2">{provider.rating}</div>
                    <div className="flex justify-center mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 md:h-5 md:w-5 fill-current text-warning" />
                      ))}
                    </div>
                    <div className="text-muted-foreground text-sm md:text-base">
                      Based on {provider.totalReviews.toLocaleString()} reviews
                    </div>
                  </div>

                  <div className="space-y-2">
                    {ratingBreakdown.map((item) => (
                      <div key={item.stars} className="flex items-center gap-2">
                        <span className="text-xs md:text-sm w-6">{item.stars}★</span>
                        <Progress value={item.percentage} className="flex-1" />
                        <span className="text-xs md:text-sm text-muted-foreground w-8 md:w-10">{item.percentage}%</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Individual Reviews */}
              <div className="lg:col-span-2 space-y-3 md:space-y-4">
                {reviews.map((review) => (
                  <Card key={review.id} className="card-elevated">
                    <CardContent className="p-4 md:p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-sm md:text-base">{review.author}</span>
                            {review.verified && (
                              <Badge variant="secondary" className="text-xs">
                                Verified
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-1 mb-1">
                            {[...Array(review.rating)].map((_, i) => (
                              <Star key={i} className="h-3 w-3 md:h-4 md:w-4 fill-current text-warning" />
                            ))}
                          </div>
                          <div className="text-xs md:text-sm text-muted-foreground">
                            {review.corridor} • ${review.transferAmount} • {review.date}
                          </div>
                        </div>
                      </div>
                      <p className="text-foreground text-sm md:text-base">{review.comment}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="fees" className="space-y-4 md:space-y-6">
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="text-lg md:text-xl">Fee Structure</CardTitle>
              </CardHeader>
              <CardContent>
                {provider.paymentOptions && provider.paymentOptions.length > 0 ? (
                  <div className="space-y-4">
                    <div className="p-3 md:p-4 bg-primary/10 rounded-lg border border-primary/20">
                      <h3 className="font-medium mb-2 text-sm md:text-base text-primary">Transparent Pricing</h3>
                      <p className="text-xs md:text-sm text-foreground">
                        {provider.name} offers competitive rates with transparent fees. See details below.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                      {provider.paymentOptions.map((option: PaymentOption, index: number) => (
                        <div key={option.id || index} className="p-3 md:p-4 border rounded-lg">
                          <h4 className="font-medium mb-2 text-sm md:text-base">
                            {option.payInMethod.replace(/_/g, ' ')} → {option.payoutMethod.replace(/_/g, ' ')}
                          </h4>
                          <p className="text-xs md:text-sm text-muted-foreground mb-2">
                            {option.sourceCurrency} → {option.targetCurrency}
                          </p>
                          {option.exchangeRate && (
                            <div className="text-xl md:text-2xl font-bold mb-1">
                              {new Intl.NumberFormat('en-US', {
                                minimumFractionDigits: 0,
                                maximumFractionDigits: 2,
                              }).format(Number(option.exchangeRate))}
                            </div>
                          )}
                          <div className="text-xs text-muted-foreground space-y-1">
                            {option.providerFee !== undefined && option.providerFee > 0 && (
                              <p>Provider Fee: {new Intl.NumberFormat('en-US', {
                                style: 'currency',
                                currency: option.sourceCurrency || 'USD',
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              }).format(option.providerFee)}</p>
                            )}
                            {option.payInFee !== undefined && option.payInFee > 0 && (
                              <p>Pay In Fee: {new Intl.NumberFormat('en-US', {
                                style: 'currency',
                                currency: option.sourceCurrency || 'USD',
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              }).format(option.payInFee)}</p>
                            )}
                            {option.payoutFee !== undefined && option.payoutFee > 0 && (
                              <p>Payout Fee: {new Intl.NumberFormat('en-US', {
                                style: 'currency',
                                currency: option.sourceCurrency || 'USD',
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              }).format(option.payoutFee)}</p>
                            )}
                            {option.totalFee !== undefined && option.totalFee > 0 && (
                              <p className="font-medium">Total Fee: {new Intl.NumberFormat('en-US', {
                                style: 'currency',
                                currency: option.sourceCurrency || 'USD',
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              }).format(option.totalFee)}</p>
                            )}
                          </div>
                          {option.estimatedDeliveryTime && (
                            <p className="text-xs text-muted-foreground mt-2">
                              Delivery: {option.estimatedDeliveryTime}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <p>No payment options available</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
