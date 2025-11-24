"use client";

import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Plus, Trash2 } from 'lucide-react';

interface PaymentOption {
  payIn: string;
  payOut: string;
  providerFee: number;
  payInFee: number;
  payoutFee: number;
  totalFee: number;
  estimatedDelivery: string;
  formattedEstimatedDelivery: string;
  sourceCurrency: string;
  targetCurrency: string;
  exchangeRate: number;
}

interface ProviderFormData {
  name: string;
  logo: string;
  url: string;
  status: string;
  link: string;
  features: string[];
  founded_in: number | null;
  monthly_volume: string | null;
  paymentOptions: PaymentOption[];
}

interface ProviderForEdit {
  provider_id: number;
  name: string;
  link?: string;
  features?: string[];
  founded_in?: number | null;
  monthly_volume?: string | null;
  paymentOptions?: Array<{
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
  }>;
}

interface AddProviderDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (data: ProviderFormData) => void | Promise<void>;
  isLoading?: boolean;
  provider?: ProviderForEdit | null;
}

const PAY_IN_OPTIONS = [
  { value: 'DEBIT', label: 'Debit Card' },
  { value: 'CREDIT', label: 'Credit Card' },
  { value: 'BANK_TRANSFER', label: 'Bank Transfer' },
  { value: 'INTERNATIONAL_DEBIT', label: 'International Debit' },
  { value: 'MC_BUSINESS_CREDIT', label: 'Mastercard Business Credit' },
  { value: 'MC_DEBIT_OR_PREPAID', label: 'Mastercard Debit/Prepaid' },
  { value: 'CARD', label: 'Card' },
  { value: 'MAESTRO', label: 'Maestro' },
  { value: 'INT_DEBIT_WITH_EUROPEAN_CARD', label: 'International Debit (European)' },
  { value: 'INT_CREDIT_WITH_EUROPEAN_CARD', label: 'International Credit (European)' },
];

const PAY_OUT_OPTIONS = [
  { value: 'BANK_TRANSFER', label: 'Bank Transfer' },
  { value: 'CASH_PICKUP', label: 'Cash Pickup' },
  { value: 'MOBILE_WALLET', label: 'Mobile Wallet' },
  { value: 'HOME_DELIVERY', label: 'Home Delivery' },
];

const CURRENCIES = [
  'USD', 'EUR', 'GBP', 'CAD', 'AUD', 'JPY', 'CHF', 'CNY', 'INR', 'MXN',
  'BRL', 'ZAR', 'SGD', 'HKD', 'NZD', 'SEK', 'NOK', 'DKK', 'PLN', 'CZK',
];

export function AddProviderDialog({
  open,
  onOpenChange,
  onSave,
  isLoading = false,
  provider = null,
}: AddProviderDialogProps) {
  const [formData, setFormData] = useState<ProviderFormData>({
    name: '',
    logo: '',
    url: '',
    status: 'active',
    link: '',
    features: [],
    founded_in: null,
    monthly_volume: null,
    paymentOptions: [],
  });

  const [featureInput, setFeatureInput] = useState('');

  // Update form data when provider changes (for edit mode)
  useEffect(() => {
    if (provider && open) {
      // Map API format to form format
      const paymentOptions = provider.paymentOptions?.map((po) => ({
        payIn: po.payInMethod,
        payOut: po.payoutMethod,
        providerFee: po.providerFee || 0,
        payInFee: po.payInFee || 0,
        payoutFee: po.payoutFee || 0,
        totalFee: po.totalFee || 0,
        estimatedDelivery: po.estimatedDeliveryTime || '',
        formattedEstimatedDelivery: po.estimatedDeliveryTime || '',
        sourceCurrency: po.sourceCurrency,
        targetCurrency: po.targetCurrency,
        exchangeRate: po.exchangeRate || 0,
      })) || [];

      setFormData({
        name: provider.name,
        logo: '',
        url: '',
        status: 'active',
        link: provider.link || '',
        features: provider.features || [],
        founded_in: provider.founded_in || null,
        monthly_volume: provider.monthly_volume || null,
        paymentOptions,
      });
    } else if (!provider && open) {
      // Reset form for add mode
      setFormData({
        name: '',
        logo: '',
        url: '',
        status: 'active',
        link: '',
        features: [],
        founded_in: null,
        monthly_volume: null,
        paymentOptions: [],
      });
      setFeatureInput('');
    }
  }, [provider, open]);

  const addPaymentOption = () => {
    setFormData({
      ...formData,
      paymentOptions: [
        ...formData.paymentOptions,
        {
          payIn: '',
          payOut: '',
          providerFee: 0,
          payInFee: 0,
          payoutFee: 0,
          totalFee: 0,
          estimatedDelivery: '',
          formattedEstimatedDelivery: '',
          sourceCurrency: 'USD',
          targetCurrency: 'EUR',
          exchangeRate: 0,
        },
      ],
    });
  };

  const removePaymentOption = (index: number) => {
    setFormData({
      ...formData,
      paymentOptions: formData.paymentOptions.filter((_, i) => i !== index),
    });
  };

  const updatePaymentOption = (index: number, field: keyof PaymentOption, value: any) => {
    const updated = [...formData.paymentOptions];
    updated[index] = { ...updated[index], [field]: value };
    
    // Auto-calculate total fee if provider fee, payIn fee, or payout fee changes
    if (field === 'providerFee' || field === 'payInFee' || field === 'payoutFee') {
      updated[index].totalFee = Number(updated[index].providerFee || 0) + Number(updated[index].payInFee || 0) + Number(updated[index].payoutFee || 0);
    }
    
    setFormData({ ...formData, paymentOptions: updated });
  };


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSave(formData);
    // Reset form
    setFormData({
      name: '',
      logo: '',
      url: '',
      status: 'active',
      link: '',
      features: [],
      founded_in: null,
      monthly_volume: null,
      paymentOptions: [],
    });
    setFeatureInput('');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-heading">
            {provider ? 'Edit Provider' : 'Add New Provider'}
          </DialogTitle>
          <DialogDescription>
            {provider 
              ? 'Update the money transfer provider and its payment options'
              : 'Add a new money transfer provider with payment and delivery options'
            }
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Provider Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Provider Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="e.g., Wise"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="link">Provider Link</Label>
                <Input
                  id="link"
                  type="url"
                  value={formData.link}
                  onChange={(e) =>
                    setFormData({ ...formData, link: e.target.value })
                  }
                  placeholder="https://provider.com"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="founded_in">Founded In (Year)</Label>
                  <Input
                    id="founded_in"
                    type="number"
                    min="1800"
                    max={new Date().getFullYear()}
                    value={formData.founded_in || ''}
                    onChange={(e) =>
                      setFormData({ 
                        ...formData, 
                        founded_in: e.target.value ? parseInt(e.target.value) : null 
                      })
                    }
                    placeholder="e.g., 2011"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="monthly_volume">Monthly Volume</Label>
                  <Input
                    id="monthly_volume"
                    value={formData.monthly_volume || ''}
                    onChange={(e) =>
                      setFormData({ 
                        ...formData, 
                        monthly_volume: e.target.value || null 
                      })
                    }
                    placeholder="e.g., $8.5B"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="features">Features</Label>
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <Input
                      id="features"
                      value={featureInput}
                      onChange={(e) => setFeatureInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && featureInput.trim()) {
                          e.preventDefault();
                          setFormData({
                            ...formData,
                            features: [...formData.features, featureInput.trim()],
                          });
                          setFeatureInput('');
                        }
                      }}
                      placeholder="Enter a feature and press Enter"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        if (featureInput.trim()) {
                          setFormData({
                            ...formData,
                            features: [...formData.features, featureInput.trim()],
                          });
                          setFeatureInput('');
                        }
                      }}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  {formData.features.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {formData.features.map((feature, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="flex items-center gap-1"
                        >
                          {feature}
                          <button
                            type="button"
                            onClick={() => {
                              setFormData({
                                ...formData,
                                features: formData.features.filter((_, i) => i !== index),
                              });
                            }}
                            className="ml-1 hover:text-destructive"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              {/* <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Provider Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="e.g., Wise"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="logo">Logo (Text or URL) *</Label>
                  <Input
                    id="logo"
                    value={formData.logo}
                    onChange={(e) =>
                      setFormData({ ...formData, logo: e.target.value })
                    }
                    placeholder="e.g., W or https://logo.url"
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="url">Provider URL *</Label>
                  <Input
                    id="url"
                    type="url"
                    value={formData.url}
                    onChange={(e) =>
                      setFormData({ ...formData, url: e.target.value })
                    }
                    placeholder="https://provider.com"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status">Status *</Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value) =>
                      setFormData({ ...formData, status: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div> */}
            </CardContent>
          </Card>

          {/* Payment Options */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Payment Options</CardTitle>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addPaymentOption}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add Payment Option
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {formData.paymentOptions.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <p>No payment options added yet.</p>
                  <p className="text-sm mt-1">
                    Click "Add Payment Option" to get started.
                  </p>
                </div>
              ) : (
                formData.paymentOptions.map((option, index) => (
                  <Card key={index} className="border-2">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base">
                          Payment Option {index + 1}
                        </CardTitle>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removePaymentOption(index)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Pay In Method *</Label>
                          <Select
                            value={option.payIn}
                            onValueChange={(value) =>
                              updatePaymentOption(index, 'payIn', value)
                            }
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select pay in method" />
                            </SelectTrigger>
                            <SelectContent>
                              {PAY_IN_OPTIONS.map((opt) => (
                                <SelectItem key={opt.value} value={opt.value}>
                                  {opt.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Pay Out Method *</Label>
                          <Select
                            value={option.payOut}
                            onValueChange={(value) =>
                              updatePaymentOption(index, 'payOut', value)
                            }
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select pay out method" />
                            </SelectTrigger>
                            <SelectContent>
                              {PAY_OUT_OPTIONS.map((opt) => (
                                <SelectItem key={opt.value} value={opt.value}>
                                  {opt.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Source Currency *</Label>
                          <Select
                            value={option.sourceCurrency}
                            onValueChange={(value) =>
                              updatePaymentOption(index, 'sourceCurrency', value)
                            }
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {CURRENCIES.map((currency) => (
                                <SelectItem key={currency} value={currency}>
                                  {currency}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Target Currency *</Label>
                          <Select
                            value={option.targetCurrency}
                            onValueChange={(value) =>
                              updatePaymentOption(index, 'targetCurrency', value)
                            }
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {CURRENCIES.map((currency) => (
                                <SelectItem key={currency} value={currency}>
                                  {currency}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>Exchange Rate *</Label>
                        <Input
                          type="number"
                          step="0.0001"
                          min="0"
                          value={option.exchangeRate || ''}
                          onChange={(e) =>
                            updatePaymentOption(
                              index,
                              'exchangeRate',
                              parseFloat(e.target.value) || 0
                            )
                          }
                          placeholder="e.g., 0.8845"
                        />
                      </div>

                      <Separator />

                      <div className="space-y-2">
                        <Label>Fees</Label>
                        <div className="grid grid-cols-3 gap-4">
                          <div className="space-y-2">
                            <Label className="text-sm">Provider Fee</Label>
                            <Input
                              type="number"
                              step="0.01"
                              min="0"
                              value={option.providerFee || ''}
                              onChange={(e) =>
                                updatePaymentOption(
                                  index,
                                  'providerFee',
                                  parseFloat(e.target.value) || 0
                                )
                              }
                              placeholder="0.00"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-sm">Pay In Fee</Label>
                            <Input
                              type="number"
                              step="0.01"
                              min="0"
                              value={option.payInFee || ''}
                              onChange={(e) =>
                                updatePaymentOption(
                                  index,
                                  'payInFee',
                                  parseFloat(e.target.value) || 0
                                )
                              }
                              placeholder="0.00"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-sm">Payout Fee</Label>
                            <Input
                              type="number"
                              step="0.01"
                              min="0"
                              value={option.payoutFee || ''}
                              onChange={(e) =>
                                updatePaymentOption(
                                  index,
                                  'payoutFee',
                                  parseFloat(e.target.value) || 0
                                )
                              }
                              placeholder="0.00"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-sm">Total Fee</Label>
                            <Input
                              type="number"
                              step="0.01"
                              min="0"
                              value={option.totalFee || ''}
                              onChange={(e) =>
                                updatePaymentOption(
                                  index,
                                  'totalFee',
                                  parseFloat(e.target.value) || 0
                                )
                              }
                              placeholder="0.00"
                              readOnly
                              className="bg-muted"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>Estimated Delivery</Label>
                        <Input
                          value={option.formattedEstimatedDelivery}
                          onChange={(e) =>
                            updatePaymentOption(
                              index,
                              'formattedEstimatedDelivery',
                              e.target.value
                            )
                          }
                          placeholder="e.g., in seconds, in 5 hours"
                        />
                      </div>

                    </CardContent>
                  </Card>
                ))
              )}
            </CardContent>
          </Card>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="btn-primary"
              disabled={formData.paymentOptions.length === 0 || isLoading}
            >
              {isLoading ? (provider ? 'Updating...' : 'Adding...') : (provider ? 'Update Provider' : 'Add Provider')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

