"use client";

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, Shield, Clock, TrendingUp, TrendingDown, RefreshCw, Globe, CreditCard, Wallet, Building2, Check, Circle, Receipt, Info, ChevronDown, ChevronUp, Eye } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import exchangeRateService from '@/services/exchangeRate.service';
import { getCurrencyCode } from '@/utils/currencyMapper';

interface PaymentOption {
  formattedEstimatedDelivery: string;
  estimatedDeliveryDelays: any[];
  allowedProfileTypes: string[];
  feePercentage: number;
  estimatedDelivery: string;
  sourceAmount: number;
  targetAmount: number;
  sourceCurrency: string;
  targetCurrency: string;
  payOut: string;
  payIn: string;
  price: {
    priceSetId: number;
    total: {
      type: string;
      label: string;
      value: {
        amount: number;
        currency: string;
        label: string;
      };
    };
    items: Array<{
      type: string;
      label: string;
      value: {
        amount: number;
        currency: string;
        label: string;
      };
    }>;
  };
  fee: {
    transferwise: number;
    payIn: number;
    discount: number;
    total: number;
    priceSetId: number;
    partner: number;
  };
  disabled: boolean;
}

interface WiseQuoteData {
  sourceAmount: number;
  guaranteedTargetAmountAllowed: boolean;
  targetAmountAllowed: boolean;
  paymentOptions: PaymentOption[];
  rate?: number;
}

interface ProviderPaymentOption {
  id?: string;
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
  sourceAmount?: number;
  targetAmount?: number;
}

interface Provider {
  provider_id: string;
  name: string;
  updatedAt?: string;
  paymentOptions: ProviderPaymentOption[];
}

interface ExchangeRateResponse {
  wise?: WiseQuoteData;
  providers?: {
    [key: string]: Provider;
  };
}

// Payment type descriptions
const PAYMENT_TYPE_DESCRIPTIONS: Record<string, string> = {
  'BALANCE': 'Payment made from the customer\'s Wise account balance (wallet).',
  'BANK_TRANSFER': 'Direct bank-to-bank transfer payment method.',
  'CARD': 'Generic card payment where the exact scheme/type isn\'t specified.',
  'CREDIT': 'Generic credit card payment (scheme not specified).',
  'DEBIT': 'Generic debit card payment (scheme not specified).',
  'INTERNATIONAL_CREDIT': 'Credit card issued outside the customer\'s/merchant\'s domestic region, processed as an international card.',
  'INTERNATIONAL_DEBIT': 'Debit card issued outside the customer\'s/merchant\'s domestic region, processed as an international card.',
  'INT_CREDIT_WITH_EUROPEAN_CARD': 'Credit card issued outside the customer\'s/merchant\'s domestic region, processed as an international card.',
  'INT_DEBIT_WITH_EUROPEAN_CARD': 'Debit card issued outside the customer\'s/merchant\'s domestic region, processed as an international card.',
  'IDEAL': 'IDEAL online bank transfer method used in the Netherlands; real‑time bank‑to‑bank payment.',
  'MAESTRO': 'Maestro (Mastercard) debit card brand; often PIN‑based; being phased out in some markets.',
  'MC_CREDIT': 'Mastercard credit card.',
  'MC_DEBIT_OR_PREPAID': 'Mastercard card identified as either debit or prepaid (BIN data does not distinguish).',
  'MC_BUSINESS_CREDIT': 'Mastercard commercial/business credit card.',
  'MC_BUSINESS_DEBIT': 'Mastercard commercial/business debit card.',
  'VISA_CREDIT': 'Visa credit card.',
  'VISA_DEBIT_OR_PREPAID': 'Visa card identified as either debit or prepaid (BIN data does not distinguish).',
  'VISA_BUSINESS_CREDIT': 'Visa commercial/business credit card.',
  'VISA_BUSINESS_DEBIT': 'Visa commercial/business debit card.',
};

// Component that uses useSearchParams - must be wrapped in Suspense
function ExchangeRatesContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [exchangeData, setExchangeData] = useState<ExchangeRateResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sourceCurrency, setSourceCurrency] = useState<string>('USD');
  const [targetCurrency, setTargetCurrency] = useState<string>('EUR');
  const [amount, setAmount] = useState<string>('100');
  const [selectedPaymentOption, setSelectedPaymentOption] = useState<PaymentOption | null>(null);
  // Track selected payment option per provider
  const [selectedOptionsByProvider, setSelectedOptionsByProvider] = useState<Record<string, PaymentOption>>({});
  const [showAllPaymentOptions, setShowAllPaymentOptions] = useState<boolean>(false);

  // Convert providers object to array
  const getProvidersArray = (): Provider[] => {
    if (!exchangeData?.providers) return [];
    return Object.values(exchangeData.providers);
  };

  // Convert provider payment options to PaymentOption format
  const convertProviderPaymentOption = (option: ProviderPaymentOption, sourceAmount: number): PaymentOption => {
    // Calculate targetAmount from exchangeRate if not provided
    const targetAmount = option.targetAmount || (sourceAmount * (option.exchangeRate || 0));
    
    return {
      formattedEstimatedDelivery: option.estimatedDeliveryTime || '',
      estimatedDeliveryDelays: [],
      allowedProfileTypes: [],
      feePercentage: 0,
      estimatedDelivery: '',
      sourceAmount: option.sourceAmount || sourceAmount,
      targetAmount: targetAmount,
      sourceCurrency: option.sourceCurrency,
      targetCurrency: option.targetCurrency,
      payOut: option.payoutMethod,
      payIn: option.payInMethod,
      price: {
        priceSetId: 0,
        total: {
          type: 'TOTAL',
          label: 'Total fees',
          value: {
            amount: option.totalFee || 0,
            currency: option.sourceCurrency,
            label: `${option.totalFee || 0} ${option.sourceCurrency}`
          }
        },
        items: [
          {
            type: 'PAYIN',
            label: 'Payment fee',
            value: {
              amount: option.payInFee || 0,
              currency: option.sourceCurrency,
              label: `${option.payInFee || 0} ${option.sourceCurrency}`
            }
          },
          {
            type: 'PAYOUT',
            label: 'Payout fee',
            value: {
              amount: option.payoutFee || 0,
              currency: option.sourceCurrency,
              label: `${option.payoutFee || 0} ${option.sourceCurrency}`
            }
          },
          {
            type: 'TRANSFERWISE',
            label: 'Provider fee',
            value: {
              amount: option.providerFee || 0,
              currency: option.sourceCurrency,
              label: `${option.providerFee || 0} ${option.sourceCurrency}`
            }
          }
        ]
      },
      fee: {
        transferwise: option.providerFee || 0,
        payIn: option.payInFee || 0,
        discount: 0,
        total: option.totalFee || 0,
        priceSetId: 0,
        partner: 0
      },
      disabled: false
    };
  };

  // Get all providers with their data
  const getAllProviders = (): Array<{ id: string; name: string; updatedAt?: string; paymentOptions: PaymentOption[]; sourceAmount: number }> => {
    if (!exchangeData) return [];
    
    const providers: Array<{ id: string; name: string; updatedAt?: string; paymentOptions: PaymentOption[]; sourceAmount: number }> = [];
    const sourceAmount = exchangeData.wise?.sourceAmount || parseFloat(amount);
    
    // Add Wise provider if exists
    if (exchangeData.wise?.paymentOptions && exchangeData.wise.paymentOptions.length > 0) {
      providers.push({
        id: 'wise',
        name: 'Wise',
        paymentOptions: exchangeData.wise.paymentOptions,
        sourceAmount: exchangeData.wise.sourceAmount
      });
    }
    
    // Add other providers
    const providersArray = getProvidersArray();
    providersArray.forEach(provider => {
      if (provider.paymentOptions && provider.paymentOptions.length > 0) {
        providers.push({
          id: provider.provider_id,
          name: provider.name,
          updatedAt: provider.updatedAt,
          paymentOptions: provider.paymentOptions.map(opt => convertProviderPaymentOption(opt, sourceAmount)),
          sourceAmount: sourceAmount
        });
      }
    });
    
    return providers;
  };

  // Filter payment options to show only MC_DEBIT_OR_PREPAID when equivalent methods exist
  const filterPaymentOptions = (options: PaymentOption[]): PaymentOption[] => {
    const equivalentMethods = ['MC_DEBIT_OR_PREPAID', 'CARD', 'MAESTRO'];
    const hasMC_DEBIT_OR_PREPAID = options.some(opt => opt.payIn === 'MC_DEBIT_OR_PREPAID');
    const hasCARD = options.some(opt => opt.payIn === 'CARD');
    const hasMAESTRO = options.some(opt => opt.payIn === 'MAESTRO');
    
    // If multiple equivalent methods exist, keep only MC_DEBIT_OR_PREPAID
    if ((hasCARD || hasMAESTRO) && hasMC_DEBIT_OR_PREPAID) {
      return options.filter(opt => !equivalentMethods.includes(opt.payIn) || opt.payIn === 'MC_DEBIT_OR_PREPAID');
    }
    
    // If only CARD and MAESTRO exist (but not MC_DEBIT_OR_PREPAID), keep them as is
    // Otherwise return all options
    return options;
  };

  useEffect(() => {
    // Get query parameters from URL
    const urlAmount = searchParams?.get('amount');
    const urlFrom = searchParams?.get('from');
    const urlTo = searchParams?.get('to');

    if (urlAmount) setAmount(urlAmount);
    if (urlFrom) {
      const currency = getCurrencyCode(urlFrom);
      setSourceCurrency(currency);
    }
    if (urlTo) {
      const currency = getCurrencyCode(urlTo);
      setTargetCurrency(currency);
    }

    // Fetch Wise data if we have all required params
    if (urlAmount && urlFrom && urlTo) {
      const source = getCurrencyCode(urlFrom);
      const target = getCurrencyCode(urlTo);
      fetchWiseExchangeRate(source, target, parseFloat(urlAmount));
    }
  }, [searchParams]);

  const fetchWiseExchangeRate = async (source: string, target: string, sourceAmount: number) => {
    setLoading(true);
    setError(null);
    try {
      const response = await exchangeRateService.fetchLiveExchangeRate({
        sourceCurrency: source,
        targetCurrency: target,
        sourceAmount: sourceAmount,
      });

      if (response.success && response.data) {
        setExchangeData(response.data);
        
        // Auto-select first payment option for each provider
        const selections: Record<string, PaymentOption> = {};
        
        // Handle wise data
        if (response.data.wise?.paymentOptions && response.data.wise.paymentOptions.length > 0) {
          const filtered = filterPaymentOptions(response.data.wise.paymentOptions);
          if (filtered.length > 0) {
            selections['wise'] = filtered[0];
            setSelectedPaymentOption(filtered[0]); // Keep global selection for backward compatibility
          }
        }
        
        // Handle other providers
        if (response.data.providers && Object.keys(response.data.providers).length > 0) {
          const providersArray = Object.values(response.data.providers) as Provider[];
          const sourceAmount = response.data.wise?.sourceAmount || parseFloat(amount);
          
          providersArray.forEach(provider => {
            if (provider.paymentOptions && provider.paymentOptions.length > 0) {
              const converted = provider.paymentOptions.map(opt => convertProviderPaymentOption(opt, sourceAmount));
              const filtered = filterPaymentOptions(converted);
              if (filtered.length > 0) {
                selections[provider.provider_id] = filtered[0];
              }
            }
          });
        }
        
        setSelectedOptionsByProvider(selections);
      } else {
        setError('Failed to fetch exchange rates');
      }
    } catch (err: any) {
      console.error('Error fetching Wise exchange rate:', err);
      setError(err.response?.data?.message || err.message || 'Failed to fetch exchange rates');
    } finally {
      setLoading(false);
    }
  };


  const getPayInIcon = (payIn: string) => {
    switch (payIn.toUpperCase()) {
      case 'DEBIT':
        return <CreditCard className="h-4 w-4" />;
      case 'CREDIT':
        return <CreditCard className="h-4 w-4" />;
      case 'BANK_TRANSFER':
        return <Building2 className="h-4 w-4" />;
      default:
        return <Wallet className="h-4 w-4" />;
    }
  };

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(num);
  };

  // Format payment option label for display
  const formatPaymentOptionLabel = (option: PaymentOption) => {
    const payInLabel = option.payIn.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());
    const payOutLabel = option.payOut.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());

    // Create a short label
    if (option.fee.total === 0) {
      return 'No fees';
    }
    return `${payInLabel}`;
  };

  // Calculate exchange rate from selected payment option
  const getExchangeRate = (paymentOption: PaymentOption | null) => {
    if (!paymentOption) {
      return null;
    }
    return paymentOption.targetAmount / paymentOption.sourceAmount;
  };

  // Calculate estimated savings vs traditional banks
  // "You save" shows how much more the recipient gets compared to using a traditional bank
  // Traditional banks charge: 3-5% markup on exchange rate + fixed fees ($15-50)
  const calculateEstimatedSavings = (paymentOption: PaymentOption | null) => {
    if (!paymentOption || !exchangeData) {
      return null;
    }

    const sourceAmount = exchangeData.wise?.sourceAmount || parseFloat(amount);
    const wiseFee = paymentOption.fee.total;
    const wiseTargetAmount = paymentOption.targetAmount;

    // Calculate Wise's effective rate (what recipient gets per source currency sent)
    // This is the actual rate after all fees
    const wiseEffectiveRate = wiseTargetAmount / sourceAmount;

    // Estimate traditional bank costs
    // Banks typically charge 3-5% markup on exchange rate + fixed fees
    const bankMarkup = 0.04; // 4% markup (banks give 4% worse rate)

    // Bank fixed fees vary by amount (percentage for small, fixed for large)
    const bankFixedFee = sourceAmount < 1000
      ? Math.max(5, sourceAmount * 0.05) // 5% or minimum $5 for small amounts
      : 30; // Fixed $30 for larger amounts

    // Get the base exchange rate (before fees) - approximate from Wise's rate
    // Wise rate = targetAmount / sourceAmount (after fees)
    // To get base rate, we need: baseRate = targetAmount / (sourceAmount - fee)
    // But for comparison, we'll use the mid-market rate approximation
    const baseRate = wiseTargetAmount / (sourceAmount - wiseFee);

    // Bank's worse exchange rate (4% markup means rate is 4% worse than base)
    const bankRate = baseRate * (1 - bankMarkup);

    // With bank: Fee deducted first, then convert at worse rate
    // Example: Send $10 USD, bank charges $5 fee, convert $5 at worse rate
    const bankAmountAfterFee = Math.max(0, sourceAmount - bankFixedFee);
    const bankTargetAmount = bankAmountAfterFee * bankRate;

    // Savings = How much MORE recipient gets with Wise vs bank
    // Convert the difference back to source currency for "You save" display
    const recipientDifference = wiseTargetAmount - bankTargetAmount;

    // Convert difference to source currency equivalent using base rate
    // If recipient gets 32 PKR more, that's equivalent to savings in USD
    const savingsInSourceCurrency = recipientDifference / baseRate;

    return savingsInSourceCurrency > 0 ? Math.round(savingsInSourceCurrency * 100) / 100 : 0;
  };

  // Memoize calculations - these will be calculated per provider
  // Note: exchangeRate and estimatedSavings are now calculated per provider in the render

  return (
    <div className="bg-gradient-subtle">
        {/* Hero Section */}
        <section className="py-8 md:py-16 px-4">
          <div className="container mx-auto">
            <div className="text-center mb-8 md:mb-12">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-4 md:mb-6 bg-gradient-primary bg-clip-text text-transparent">
                Best Exchange Rates Comparison
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
                Compare real-time exchange rates from top money transfer providers.
                Find the best rates and save more on your international transfers.
              </p>
            </div>
          </div>
        </section>

        {/* Rates Comparison */}
        <section className="pb-12 md:pb-20 px-4">
          <div className="container mx-auto">
            <div className="max-w-4xl mx-auto">
              {/* All Providers */}
              {exchangeData && getAllProviders().map((provider) => {
                const filteredOptions = filterPaymentOptions(provider.paymentOptions);
                // Get the selected option for this specific provider
                const providerSelectedOption = selectedOptionsByProvider[provider.id] || null;
                
                return (
                  <Card key={provider.id} className="card-provider hover-lift ring-2 ring-success mb-6">
                    {provider.id === 'wise' && (
                      <div className="absolute -top-3 left-4 md:left-6">
                        <Badge className="bg-success text-success-foreground font-medium text-xs md:text-sm">
                          💰 Best Rates
                        </Badge>
                      </div>
                    )}

                  <CardContent className="p-4 md:p-6">
                    <div className="space-y-6">
                      {/* Provider Info */}
                      <div className="flex items-center justify-between gap-3 md:gap-4">
                        <div className="flex items-center gap-3 md:gap-4 flex-1 min-w-0">
                          <div className="w-10 h-10 md:w-12 md:h-12 bg-background-subtle rounded-lg flex items-center justify-center border flex-shrink-0">
                            <span className="text-lg md:text-xl font-bold text-primary">
                              {provider.name.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div className="min-w-0 flex-1">
                            <h3 className="font-heading font-bold text-base md:text-lg">
                              {provider.name}
                            </h3>
                            <div className="flex items-center gap-1 mb-1">
                              <Star className="h-3 w-3 md:h-4 md:w-4 fill-current text-warning" />
                              <span className="text-xs md:text-sm font-medium">4.8</span>
                              <span className="text-xs text-muted-foreground hidden sm:inline">
                                (125,000 reviews)
                              </span>
                            </div>
                            {provider.id !== 'wise' && provider.updatedAt && (
                              <div className="mt-2">
                                <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 text-xs font-medium">
                                  <Clock className="h-3 w-3 mr-1.5" />
                                  Updated {new Date(provider.updatedAt).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'short',
                                    day: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit'
                                  })}
                                </Badge>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex-shrink-0">
                          <Button
                            variant="outline"
                            size="sm"
                            asChild
                            className="flex items-center gap-2"
                          >
                            <Link href={`/provider/${provider.id}?amount=${amount}&from=${searchParams?.get('from') || 'US'}&to=${searchParams?.get('to') || 'IN'}`}>
                              <Eye className="h-4 w-4" />
                              <span className="hidden sm:inline">View Details</span>
                            </Link>
                          </Button>
                        </div>
                      </div>

                      {/* Selected Payment Option Details for this provider */}
                      {providerSelectedOption && (
                        <div className="space-y-4 pt-4 border-t border-card-border">
                          {/* First Row: Recipient Gets & You Save */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div className="bg-primary-subtle rounded-lg p-4">
                              <div className="text-xs text-muted-foreground mb-1">Recipient gets</div>
                              <div className="text-2xl font-heading font-bold text-primary">
                                {formatCurrency(providerSelectedOption.targetAmount, providerSelectedOption.targetCurrency)}
                              </div>
                            </div>
                            <div className="bg-success-subtle rounded-lg p-4">
                              <div className="text-xs text-muted-foreground mb-1">You save</div>
                              <div className="text-xl font-heading font-bold text-success">
                                {(() => {
                                  const savings = calculateEstimatedSavings(providerSelectedOption);
                                  return savings !== null && savings > 0
                                    ? formatCurrency(savings, providerSelectedOption.sourceCurrency)
                                    : '—';
                                })()}
                              </div>
                              {(() => {
                                const savings = calculateEstimatedSavings(providerSelectedOption);
                                return savings !== null && savings > 0 && (
                                  <div className="text-xs text-muted-foreground mt-1">
                                    vs traditional banks
                                  </div>
                                );
                              })()}
                            </div>
                          </div>

                          {/* Second Row: Exchange Rate & Mid-Market Rate */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div className="bg-primary-subtle rounded-lg p-4">
                              <div className="text-xs text-muted-foreground mb-1">Exchange rate</div>
                              <div className="text-2xl font-heading font-bold text-primary">
                                {providerSelectedOption && getExchangeRate(providerSelectedOption) 
                                  ? formatNumber(getExchangeRate(providerSelectedOption)!) 
                                  : '—'}
                              </div>
                            </div>
                            <div className="bg-success-subtle rounded-lg p-4">
                              <div className="text-xs text-muted-foreground mb-1">Mid-market rate</div>
                              <div className="text-xl font-heading font-bold text-success">
                                {exchangeData?.wise?.rate ? (
                                  <span>
                                    {formatNumber(exchangeData.wise.rate)}
                                  </span>
                                ) : (
                                  <span className="text-muted-foreground">—</span>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Transfer Time & Total Fees */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                            {providerSelectedOption.formattedEstimatedDelivery && (
                              <div className="bg-primary-subtle rounded-lg p-4">
                                <div className="text-xs text-muted-foreground mb-1">Transfer time</div>
                                <div className={`text-xl font-heading font-bold ${
                                  providerSelectedOption.formattedEstimatedDelivery.toLowerCase().includes('instant') ||
                                  providerSelectedOption.formattedEstimatedDelivery.toLowerCase().includes('seconds')
                                    ? 'text-primary'
                                    : 'text-success'
                                }`}>
                                  {providerSelectedOption.formattedEstimatedDelivery}
                                </div>
                              </div>
                            )}
                            {providerSelectedOption.fee.total > 0 && (
                              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                                <div className="text-xs text-muted-foreground mb-1">Total fees</div>
                                <div className="text-xl font-heading font-bold text-red-600">
                                  {formatCurrency(providerSelectedOption.fee.total, providerSelectedOption.sourceCurrency)}
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Fee Breakdown */}
                          {providerSelectedOption.price?.items && providerSelectedOption.price.items.length > 0 && (
                            <div className="pt-4 border-t border-card-border">
                              <div className="text-xs text-muted-foreground mb-2">Fee Breakdown:</div>
                              <div className="space-y-2">
                                {providerSelectedOption.price.items.map((item: any, itemIdx: number) => (
                                  <div key={itemIdx} className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground">
                                      {item.type === 'PAYIN' ? 'Payment Option Fee' : 
                                       item.type === 'PAYOUT' ? 'Payout Fee' : 
                                       'Provider Fee'}
                                    </span>
                                    <span className="font-medium">
                                      {formatCurrency(item.value.amount, item.value.currency)}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Payment Method Info */}
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            {getPayInIcon(providerSelectedOption.payIn)}
                            <span>
                              {providerSelectedOption.payIn.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())} → {providerSelectedOption.payOut.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())}
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Payment Options as Cards */}
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {(() => {
                            const displayOptions = showAllPaymentOptions 
                              ? filteredOptions 
                              : filteredOptions.slice(0, 4);
                            
                            // Find the option with lowest total fee (most received) from filtered options
                            const mostReceivedIndex = filteredOptions.reduce((bestIdx, opt, index) => 
                              opt.fee.total < filteredOptions[bestIdx].fee.total ? index : bestIdx, 0
                            );
                            
                            return displayOptions.map((option, idx) => {
                              const originalIndex = filteredOptions.indexOf(option);
                              // Check if this option is selected for this provider
                              const isSelected = providerSelectedOption && 
                                option.payIn === providerSelectedOption.payIn &&
                                option.payOut === providerSelectedOption.payOut &&
                                option.sourceCurrency === providerSelectedOption.sourceCurrency &&
                                option.targetCurrency === providerSelectedOption.targetCurrency &&
                                Math.abs(option.fee.total - providerSelectedOption.fee.total) < 0.01;
                              const payInLabel = option.payIn.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());
                              const isMostReceived = originalIndex === mostReceivedIndex;
                            
                              const exchangeRate = option.targetAmount / option.sourceAmount;

                              return (
                                <Card
                                  key={`${provider.id}-${originalIndex}`}
                                  className={`cursor-pointer transition-all border-2 ${
                                    isSelected
                                      ? 'bg-green-50 border-green-500 shadow-md'
                                      : 'bg-card border-border hover:border-primary/50'
                                  }`}
                                  onClick={() => {
                                    setSelectedOptionsByProvider(prev => ({
                                      ...prev,
                                      [provider.id]: option
                                    }));
                                    setSelectedPaymentOption(option); // Keep global for backward compatibility
                                  }}
                              >
                                <CardContent className="p-4">
                                  <div className="flex items-center gap-2 mb-3">
                                    {isSelected ? (
                                      <div className="w-5 h-5 bg-green-500 rounded flex items-center justify-center flex-shrink-0">
                                        <Check className="h-3 w-3 text-white" />
                                      </div>
                                    ) : (
                                      <Circle className="h-5 w-5 text-muted-foreground " />
                                    )}
                                    <div className="flex-1 min-w-0">
                                      <div className="flex items-center gap-1.5">
                                        <h4 className="font-semibold text-sm text-foreground leading-tight break-words">
                                          {payInLabel || `Option ${originalIndex + 1}`}
                                        </h4>
                                        {PAYMENT_TYPE_DESCRIPTIONS[option.payIn] && (
                                          <TooltipProvider>
                                            <Tooltip>
                                              <TooltipTrigger asChild>
                                                <Info 
                                                  className="h-3.5 w-3.5 text-muted-foreground hover:text-foreground  flex-shrink-0" 
                                                  onClick={(e) => e.stopPropagation()}
                                                />
                                              </TooltipTrigger>
                                              <TooltipContent 
                                                side="top" 
                                                className="max-w-xs"
                                                onClick={(e) => e.stopPropagation()}
                                              >
                                                <p className="text-xs">{PAYMENT_TYPE_DESCRIPTIONS[option.payIn]}</p>
                                              </TooltipContent>
                                            </Tooltip>
                                          </TooltipProvider>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                  
                                  <div className="space-y-2">
                                    {exchangeRate > 0 && (
                                      <div className="flex items-center justify-between">
                                        <span className="text-xs text-muted-foreground">Exchange</span>
                                        <span className="text-sm font-medium text-green-600">
                                          {formatNumber(exchangeRate)}
                                        </span>
                                      </div>
                                    )}
                                    {option.fee.total > 0 && (
                                      <div className="flex items-center justify-between">
                                        <span className="text-xs text-muted-foreground">Total Fees</span>
                                        <div className="flex items-center gap-1">
                                          {isMostReceived && (
                                            <Check className="h-3 w-3 text-green-600" />
                                          )}
                                          <span className="text-sm font-medium text-green-600">
                                            {formatCurrency(option.fee.total, option.sourceCurrency)}
                                          </span>
                                          {isMostReceived && (
                                            <Badge variant="outline" className="text-xs bg-green-50 text-green-600 border-green-500 ml-1">
                                              Most Received
                                            </Badge>
                                          )}
                                        </div>
                                      </div>
                                    )}
                                    {option.formattedEstimatedDelivery && (
                                      <div className="flex items-center justify-between">
                                        <span className="text-xs text-muted-foreground">Delivery</span>
                                        <span className={`text-sm font-medium ${
                                          option.formattedEstimatedDelivery.toLowerCase().includes('instant') ||
                                          option.formattedEstimatedDelivery.toLowerCase().includes('seconds')
                                            ? 'text-foreground'
                                            : 'text-green-600'
                                        }`}>
                                          {option.formattedEstimatedDelivery}
                                        </span>
                                      </div>
                                    )}
                                  </div>
                                </CardContent>
                              </Card>
                            );
                            });
                          })()}
                        </div>
                        
                        {/* More/Less Button */}
                        {filteredOptions.length > 4 && (
                          <div className="flex justify-center">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setShowAllPaymentOptions(!showAllPaymentOptions)}
                              className="flex items-center gap-2"
                            >
                              {showAllPaymentOptions ? (
                                <>
                                  <ChevronUp className="h-4 w-4" />
                                  Show Less
                                </>
                              ) : (
                                <>
                                  <ChevronDown className="h-4 w-4" />
                                  Show More ({filteredOptions.length - 4} more)
                                </>
                              )}
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
                );
              })}

              {/* Loading State */}
              {loading && (
                <Card className="card-provider">
                  <CardContent className="p-8 text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent mx-auto mb-4"></div>
                    <div className="text-sm text-muted-foreground">Fetching latest rates...</div>
                  </CardContent>
                </Card>
              )}

              {/* No Data State */}
              {!loading && !exchangeData && !error && (
                <Card className="card-provider">
                  <CardContent className="p-8 text-center">
                    <div className="text-sm text-muted-foreground">No exchange rate data available</div>
                  </CardContent>
                </Card>
              )}

              {/* Rate Alert CTA */}
              <div className="mt-12 md:mt-16">
                <Card className="card-elevated bg-primary text-primary-foreground">
                  <CardContent className="p-6 md:p-8 text-center">
                    <h3 className="text-xl md:text-2xl font-heading font-bold mb-4">
                      Get Rate Alerts
                    </h3>
                    <p className="mb-6 opacity-90">
                      Never miss the best exchange rates. Set up alerts and get notified when rates reach your target.
                    </p>
                    <Button variant="secondary" size="lg">
                      Set Up Rate Alerts
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
    </div>
  );
}

// Main page component with Suspense boundary
export default function ExchangeRatesPage() {
  return (
    <Suspense fallback={
      <div className="bg-gradient-subtle min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent mx-auto mb-4"></div>
          <div className="text-sm text-muted-foreground">Loading exchange rates...</div>
        </div>
      </div>
    }>
      <ExchangeRatesContent />
    </Suspense>
  );
}
