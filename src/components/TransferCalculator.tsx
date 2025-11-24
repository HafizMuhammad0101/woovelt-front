"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Calculator } from 'lucide-react';
import { useRouter } from 'next/navigation';
import corridorsService from '@/services/corridors.service';
import geolocationService from '@/services/geolocation.service';
import { getFlagFromCountry } from '@/utils/flagMapper';
import { isEUCountry } from '@/utils/euCountries';

interface Corridor {
  code: string;
  name: string;
  flag: string;
  currencyCode: string;
}

export const TransferCalculator = () => {
  const [amount, setAmount] = useState('');
  const [fromCountry, setFromCountry] = useState('AUTO');
  const [toCountry, setToCountry] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [corridors, setCorridors] = useState<Corridor[]>([
    { code: 'AUTO', name: 'Auto-detect (Germany)', flag: '🇩🇪', currencyCode: 'EUR' }
  ]);
  const [isLoadingCorridors, setIsLoadingCorridors] = useState(true);
  const [activeFilters, setActiveFilters] = useState({
    mostReceived: true,
    fastestDelivery: false,
    noFee: false,
    bestRated: false,
    showTrendCharts: false,
    enableSmartSend: false,
  });
  const router = useRouter();

  // Fetch corridors from backend and detect user location
  useEffect(() => {
    const fetchCorridorsAndDetectLocation = async () => {
      try {
        setIsLoadingCorridors(true);

        // Fetch corridors and user location in parallel
        const [corridorsResponse, locationData] = await Promise.all([
          corridorsService.getAllCorridors(),
          geolocationService.getUserLocation(),
        ]);

        if (corridorsResponse.success && corridorsResponse.data) {
          // Transform backend data to frontend format
          const transformedCorridors: Corridor[] = corridorsResponse.data
            .filter((corridor: any) => corridor.isActive && corridor.currencyCode) // Only show active corridors with currency codes
            .sort((a: any, b: any) => a.sortOrder - b.sortOrder) // Sort by sortOrder
            .map((corridor: any) => ({
              code: corridor.key,
              name: corridor.name,
              flag: getFlagFromCountry(corridor.key),
              currencyCode: corridor.currencyCode || 'USD', // Use currencyCode from backend
            }));

          // Add AUTO option at the beginning
          const allCorridors = [...transformedCorridors];

          setCorridors(allCorridors);

          // Auto-select based on user location
          if (locationData && locationData.country_code) {
            const userCountryCode = locationData.country_code.toUpperCase();

            // Try to find a corridor matching the user's country code
            let matchingCorridor = transformedCorridors.find(
              (corridor) => corridor.code === userCountryCode
            );

            // If no direct match and user is from an EU country, try to match EU corridor
            if (!matchingCorridor && isEUCountry(userCountryCode)) {
              matchingCorridor = transformedCorridors.find(
                (corridor) => corridor.code === 'EU'
              );
            }

            if (matchingCorridor) {
              // Found matching corridor, select it
              setFromCountry(matchingCorridor.code);
            } else {
              // No matching corridor found, find USD corridor or default to first non-AUTO corridor
              const usdCorridor = transformedCorridors.find(
                (corridor) => corridor.currencyCode === 'USD'
              );

              if (usdCorridor) {
                setFromCountry(usdCorridor.code);
              } else if (transformedCorridors.length > 0) {
                // Default to first available corridor
                setFromCountry(transformedCorridors[0].code);
              }
            }
          } else {
            // Location detection failed, default to USD corridor
            const usdCorridor = transformedCorridors.find(
              (corridor) => corridor.currencyCode === 'USD'
            );

            if (usdCorridor) {
              setFromCountry(usdCorridor.code);
            } else if (transformedCorridors.length > 0) {
              // Default to first available corridor
              setFromCountry(transformedCorridors[0].code);
            }
          }
        }
      } catch (error) {
        console.error('Error fetching corridors:', error);
        // Keep default AUTO option if fetch fails
      } finally {
        setIsLoadingCorridors(false);
      }
    };

    fetchCorridorsAndDetectLocation();
  }, []);

  const handleCalculate = async () => {
    if (amount && fromCountry && toCountry) {
      setIsLoading(true);

      // Get currency codes from selected corridors
      const fromCorridor = corridors.find(c => c.code === fromCountry);
      const toCorridor = corridors.find(c => c.code === toCountry);

      const fromCurrency = fromCorridor?.currencyCode || 'EUR'; // Default to EUR for AUTO
      const toCurrency = toCorridor?.currencyCode || 'USD';

      // Add a brief delay to show loading state
      await new Promise(resolve => setTimeout(resolve, 1200));
      router.push(`/exchange-rates?amount=${amount}&from=${fromCurrency}&to=${toCurrency}`);
    }
  };

  const isValid = amount && fromCountry && toCountry && parseFloat(amount) > 0;

  return (
    <Card className="card-elevated w-full max-w-4xl mx-auto">
      <CardContent className="p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-primary-subtle rounded-lg">
            <Calculator className="h-6 w-6 text-primary" />
          </div>
          <h2 className="text-2xl font-heading font-semibold">Compare Transfer Options</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
          {/* Amount Input */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-foreground mb-2">
              Transfer Amount
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                {
                  (() => {
                    // Find currency code
                    const selectedCorridor = fromCountry === 'AUTO'
                      ? corridors.find(c => c.code === 'AUTO')
                      : corridors.find(c => c.code === fromCountry);

                    const currencyCode = selectedCorridor?.currencyCode || (fromCountry === 'AUTO' ? 'EUR' : 'USD');

                    // Map of currency codes to symbols
                    const currencySymbols: Record<string, string> = {
                      USD: '$',
                      EUR: '€',
                      GBP: '£',
                      CAD: 'CA$',
                      AUD: 'A$',
                      INR: '₹',
                      PHP: '₱',
                      MXN: 'MX$',
                      NGN: '₦',
                      KES: 'KSh',
                      JPY: '¥',
                      PKR: '₨',
                      BDT: '৳',
                      EGP: '£',
                      ZAR: 'R',
                      BRL: 'R$',
                      CNY: '¥',
                      SGD: 'S$',
                      HKD: 'HK$',
                      NZD: 'NZ$',
                      CHF: 'CHF',
                      SEK: 'kr',
                      NOK: 'kr',
                      DKK: 'kr',
                      // fallback
                    };

                    return currencySymbols[currencyCode] || currencyCode;
                  })()
                }
              </span>
              <Input
                type="number"
                placeholder="1,000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="pl-8 h-12 text-lg font-medium focus-ring"
                min="1"
              />
            </div>
          </div>

          {/* From Country */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              From
            </label>
            <Select value={fromCountry} onValueChange={setFromCountry}>
              <SelectTrigger className="h-12 focus-ring">
                <SelectValue placeholder="Country" />
              </SelectTrigger>
              <SelectContent className="bg-popover">
                {isLoadingCorridors ? (
                  <SelectItem value="loading" disabled>
                    Loading...
                  </SelectItem>
                ) : (
                  corridors.map((country) => (
                    <SelectItem key={country.code} value={country.code}>
                      <div className="flex items-center gap-2">
                        <span>{country.flag}</span>
                        <span>{country.name}</span>
                      </div>
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
          </div>

          {/* To Country */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              To
            </label>
            <Select value={toCountry} onValueChange={setToCountry}>
              <SelectTrigger className="h-12 focus-ring">
                <SelectValue placeholder="Country" />
              </SelectTrigger>
              <SelectContent className="bg-popover">
                {isLoadingCorridors ? (
                  <SelectItem value="loading" disabled>
                    Loading...
                  </SelectItem>
                ) : (
                  corridors.map((country) => (
                    <SelectItem key={country.code} value={country.code}>
                      <div className="flex items-center gap-2">
                        <span>{country.flag}</span>
                        <span>{country.name}</span>
                      </div>
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
          </div>

          {/* Calculate Button */}
          <div>
            <Button
              onClick={handleCalculate}
              disabled={!isValid || isLoading}
              className="btn-hero h-12 w-full font-heading text-lg"
              size="lg"
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-current border-t-transparent" />
              ) : (
                <>
                  Compare
                  <ArrowRight className="ml-2 h-5 w-5" />
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="mt-6">
          <div className="flex flex-wrap gap-3 justify-center">
            <Button
              variant={activeFilters.mostReceived ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveFilters(prev => ({ ...prev, mostReceived: !prev.mostReceived }))}
              className="flex items-center gap-2"
            >
              <div className="w-4 h-4 flex items-center justify-center">💰</div>
              Most Received
            </Button>
            <Button
              variant={activeFilters.fastestDelivery ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveFilters(prev => ({ ...prev, fastestDelivery: !prev.fastestDelivery }))}
              className="flex items-center gap-2"
            >
              <div className="w-4 h-4 flex items-center justify-center">⚡</div>
              Fastest Delivery
            </Button>
            <Button
              variant={activeFilters.noFee ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveFilters(prev => ({ ...prev, noFee: !prev.noFee }))}
              className="flex items-center gap-2"
            >
              <div className="w-4 h-4 flex items-center justify-center">🆓</div>
              No-Fee Transfers
            </Button>
            <Button
              variant={activeFilters.bestRated ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveFilters(prev => ({ ...prev, bestRated: !prev.bestRated }))}
              className="flex items-center gap-2"
            >
              <div className="w-4 h-4 flex items-center justify-center">⭐</div>
              Best Rated
            </Button>
            <Button
              variant={activeFilters.showTrendCharts ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveFilters(prev => ({ ...prev, showTrendCharts: !prev.showTrendCharts }))}
              className="flex items-center gap-2"
            >
              <div className="w-4 h-4 flex items-center justify-center">📈</div>
              Show Trend Charts
            </Button>
            <Button
              variant={activeFilters.enableSmartSend ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveFilters(prev => ({ ...prev, enableSmartSend: !prev.enableSmartSend }))}
              className="flex items-center gap-2"
            >
              <div className="w-4 h-4 flex items-center justify-center">🧠</div>
              Enable Smart Send
            </Button>
          </div>
        </div>

        {/* Quick Info */}
        <div className="mt-6 p-4 bg-primary-subtle rounded-lg">
          <p className="text-sm text-muted-foreground">
            💡 <strong>Save up to 85%</strong> compared to traditional banks with transparent fees and better exchange rates
          </p>
        </div>
      </CardContent>
    </Card>
  );
};