"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Calculator, DollarSign, Clock, TrendingUp } from 'lucide-react';

export default function FeesCalculatorPage() {
  const [selectedProvider, setSelectedProvider] = useState('');
  const [amount, setAmount] = useState('1000');
  const [fromCountry, setFromCountry] = useState('');
  const [toCountry, setToCountry] = useState('');
  const [fromCurrency, setFromCurrency] = useState('');
  const [toCurrency, setToCurrency] = useState('');

  const providers = [
    { id: 'wise', name: 'Wise', logo: 'W' },
    { id: 'remitly', name: 'Remitly', logo: 'R' },
    { id: 'worldremit', name: 'WorldRemit', logo: 'WR' },
    { id: 'xemoney', name: 'Xe Money', logo: 'X' },
    { id: 'moneygram', name: 'MoneyGram', logo: 'MG' },
    { id: 'westernunion', name: 'Western Union', logo: 'WU' },
  ];

  const countries = [
    { code: 'US', name: 'United States', currency: 'USD' },
    { code: 'GB', name: 'United Kingdom', currency: 'GBP' },
    { code: 'EU', name: 'European Union', currency: 'EUR' },
    { code: 'AU', name: 'Australia', currency: 'AUD' },
    { code: 'CA', name: 'Canada', currency: 'CAD' },
    { code: 'JP', name: 'Japan', currency: 'JPY' },
    { code: 'IN', name: 'India', currency: 'INR' },
    { code: 'PH', name: 'Philippines', currency: 'PHP' },
  ];

  const currencies = [
    { code: 'USD', name: 'US Dollar' },
    { code: 'EUR', name: 'Euro' },
    { code: 'GBP', name: 'British Pound' },
    { code: 'AUD', name: 'Australian Dollar' },
    { code: 'CAD', name: 'Canadian Dollar' },
    { code: 'JPY', name: 'Japanese Yen' },
    { code: 'INR', name: 'Indian Rupee' },
    { code: 'PHP', name: 'Philippine Peso' },
  ];

  const calculateFees = () => {
    if (!selectedProvider || !amount || !fromCurrency || !toCurrency) {
      return null;
    }

    // Mock calculation based on provider and amount
    const amountNum = parseFloat(amount);
    let transferFee = 0;
    let exchangeRate = 1;
    let margin = 0;

    switch (selectedProvider) {
      case 'wise':
        transferFee = Math.max(0.43, amountNum * 0.0043);
        exchangeRate = fromCurrency === 'USD' && toCurrency === 'EUR' ? 0.8456 : 1.2345;
        margin = 0;
        break;
      case 'remitly':
        transferFee = amountNum < 1000 ? 1.99 : 12.99;
        exchangeRate = fromCurrency === 'USD' && toCurrency === 'EUR' ? 0.8344 : 1.2198;
        margin = 2.5;
        break;
      case 'worldremit':
        transferFee = 2.99;
        exchangeRate = fromCurrency === 'USD' && toCurrency === 'EUR' ? 0.8312 : 1.2056;
        margin = 3;
        break;
      default:
        transferFee = 4.99;
        exchangeRate = fromCurrency === 'USD' && toCurrency === 'EUR' ? 0.8234 : 1.1876;
        margin = 4;
    }

    const recipientReceives = (amountNum - transferFee) * exchangeRate;
    const totalCost = transferFee + (amountNum * margin / 100);

    return {
      transferFee: transferFee.toFixed(2),
      exchangeRate: exchangeRate.toFixed(4),
      margin: margin.toFixed(1),
      recipientReceives: recipientReceives.toFixed(2),
      totalCost: totalCost.toFixed(2),
    };
  };

  const calculation = calculateFees();

  return (
    <div className="bg-gradient-subtle">
      
      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
              Transfer Fees Calculator
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Calculate exact fees and exchange rates for your money transfer. 
              Compare costs across different providers and corridors.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="pb-20 px-4">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Input Form */}
              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calculator className="h-5 w-5 text-primary" />
                    Transfer Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Provider Selection */}
                  <div className="space-y-2">
                    <Label htmlFor="provider">Select Provider</Label>
                    <Select onValueChange={setSelectedProvider}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose a money transfer provider" />
                      </SelectTrigger>
                      <SelectContent>
                        {providers.map((provider) => (
                          <SelectItem key={provider.id} value={provider.id}>
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 bg-primary-subtle rounded flex items-center justify-center">
                                <span className="text-xs font-bold text-primary">{provider.logo}</span>
                              </div>
                              {provider.name}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Amount */}
                  <div className="space-y-2">
                    <Label htmlFor="amount">Transfer Amount</Label>
                    <Input
                      id="amount"
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="Enter amount"
                    />
                  </div>

                  {/* From Country */}
                  <div className="space-y-2">
                    <Label htmlFor="fromCountry">Sending From</Label>
                    <Select onValueChange={setFromCountry}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select sending country" />
                      </SelectTrigger>
                      <SelectContent>
                        {countries.map((country) => (
                          <SelectItem key={country.code} value={country.code}>
                            {country.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* To Country */}
                  <div className="space-y-2">
                    <Label htmlFor="toCountry">Sending To</Label>
                    <Select onValueChange={setToCountry}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select destination country" />
                      </SelectTrigger>
                      <SelectContent>
                        {countries.map((country) => (
                          <SelectItem key={country.code} value={country.code}>
                            {country.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* From Currency */}
                  <div className="space-y-2">
                    <Label htmlFor="fromCurrency">From Currency</Label>
                    <Select onValueChange={setFromCurrency}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select currency you're sending" />
                      </SelectTrigger>
                      <SelectContent>
                        {currencies.map((currency) => (
                          <SelectItem key={currency.code} value={currency.code}>
                            {currency.code} - {currency.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* To Currency */}
                  <div className="space-y-2">
                    <Label htmlFor="toCurrency">To Currency</Label>
                    <Select onValueChange={setToCurrency}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select currency recipient receives" />
                      </SelectTrigger>
                      <SelectContent>
                        {currencies.map((currency) => (
                          <SelectItem key={currency.code} value={currency.code}>
                            {currency.code} - {currency.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <Button 
                    className="w-full btn-primary" 
                    size="lg"
                    disabled={!selectedProvider || !amount || !fromCurrency || !toCurrency}
                  >
                    Calculate Fees
                  </Button>
                </CardContent>
              </Card>

              {/* Results */}
              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-success" />
                    Calculation Results
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {calculation ? (
                    <div className="space-y-6">
                      {/* Summary */}
                      <div className="bg-success-subtle p-4 rounded-lg">
                        <div className="text-center">
                          <div className="text-3xl font-heading font-bold text-success mb-1">
                            {toCurrency} {calculation.recipientReceives}
                          </div>
                          <div className="text-sm text-success">Recipient receives</div>
                        </div>
                      </div>

                      {/* Breakdown */}
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Transfer amount</span>
                          <span className="font-medium">{fromCurrency} {amount}</span>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Transfer fee</span>
                          <span className="font-medium">{fromCurrency} {calculation.transferFee}</span>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Exchange rate</span>
                          <span className="font-medium">{calculation.exchangeRate}</span>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Rate margin</span>
                          <span className="font-medium">{calculation.margin}%</span>
                        </div>
                        
                        <div className="border-t pt-4">
                          <div className="flex justify-between items-center font-semibold">
                            <span>Total cost</span>
                            <span>{fromCurrency} {calculation.totalCost}</span>
                          </div>
                        </div>
                      </div>

                      {/* Provider Badge */}
                      <div className="text-center">
                        <Badge variant="outline" className="text-sm">
                          Calculated for {providers.find(p => p.id === selectedProvider)?.name}
                        </Badge>
                      </div>

                      {/* Action Buttons */}
                      <div className="space-y-3">
                        <Button className="w-full btn-primary">
                          Proceed with Transfer
                        </Button>
                        <Button variant="outline" className="w-full">
                          Compare with Other Providers
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-primary-subtle rounded-lg flex items-center justify-center mx-auto mb-4">
                        <Calculator className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="font-heading font-semibold text-lg mb-2">
                        Ready to Calculate
                      </h3>
                      <p className="text-muted-foreground">
                        Fill in all the details on the left to see your transfer calculation
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Additional Info */}
            <div className="mt-12">
              <Card className="card-elevated">
                <CardContent className="p-6">
                  <h3 className="font-heading font-semibold text-lg mb-4">
                    Understanding Transfer Costs
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <DollarSign className="h-4 w-4 text-primary" />
                        <span className="font-medium">Transfer Fees</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Fixed or percentage-based fees charged by the provider for processing your transfer.
                      </p>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="h-4 w-4 text-primary" />
                        <span className="font-medium">Exchange Rate</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        The rate used to convert your money from one currency to another.
                      </p>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="h-4 w-4 text-primary" />
                        <span className="font-medium">Rate Margin</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        The difference between the real market rate and the rate offered by the provider.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
