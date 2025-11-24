"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Plus, Search, Edit, Trash2, Building2, Loader2, Eye } from 'lucide-react';
import { AddProviderDialog } from '@/components/AddProviderDialog';
import providersService from '@/services/providers.service';
import { toast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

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
  provider_id: number;
  name: string;
  link?: string;
  link_count?: number;
  features?: string[];
  founded_in?: number | null;
  monthly_volume?: string | null;
  paymentOptions?: PaymentOption[];
  createdAt?: string;
  updatedAt?: string;
}

export default function ProvidersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [providers, setProviders] = useState<Provider[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [providerToDelete, setProviderToDelete] = useState<Provider | null>(null);
  const [providerToEdit, setProviderToEdit] = useState<Provider | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [providerToView, setProviderToView] = useState<Provider | null>(null);

  useEffect(() => {
    fetchProviders();
  }, []);

  const fetchProviders = async () => {
    setIsLoading(true);
    try {
      const response = await providersService.getAllProviders(true);
      if (response.success && response.data) {
        setProviders(response.data);
      } else {
        toast({
          title: 'Error',
          description: response.message || 'Failed to fetch providers',
          variant: 'destructive',
        });
      }
    } catch (error: any) {
      console.error('Error fetching providers:', error);
      toast({
        title: 'Error',
        description: error.response?.data?.message || 'Failed to fetch providers',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const filteredProviders = providers.filter((provider) =>
    provider.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddProvider = async (providerData: any) => {
    setIsCreating(true);
    try {
      // Map form data to API format
      const paymentOptions = providerData.paymentOptions.map((option: any) => ({
        payInMethod: option.payIn,
        payoutMethod: option.payOut,
        sourceCurrency: option.sourceCurrency,
        targetCurrency: option.targetCurrency,
        exchangeRate: option.exchangeRate || null,
        providerFee: option.providerFee || 0,
        payInFee: option.payInFee || 0,
        payoutFee: option.payoutFee || 0,
        totalFee: option.totalFee || 0,
        estimatedDeliveryTime: option.formattedEstimatedDelivery || null,
      }));

      const response = await providersService.createProvider({
        name: providerData.name,
        link: providerData.link || undefined,
        features: providerData.features && providerData.features.length > 0 ? providerData.features : undefined,
        founded_in: providerData.founded_in || null,
        monthly_volume: providerData.monthly_volume || null,
        paymentOptions,
      });

      if (response.success) {
        toast({
          title: 'Success',
          description: 'Provider created successfully',
        });
        await fetchProviders();
        setIsAddDialogOpen(false);
      } else {
        toast({
          title: 'Error',
          description: response.message || 'Failed to create provider',
          variant: 'destructive',
        });
      }
    } catch (error: any) {
      console.error('Error creating provider:', error);
      const errorMessage = error.response?.data?.message || 
                          (error.response?.data?.errors ? 
                            Object.values(error.response.data.errors).join(', ') : 
                            'Failed to create provider');
      toast({
        title: 'Error',
        description: errorMessage,
        variant: 'destructive',
      });
    } finally {
      setIsCreating(false);
    }
  };

  const handleDeleteProvider = async () => {
    if (!providerToDelete) return;

    try {
      const response = await providersService.deleteProvider(providerToDelete.provider_id);
      if (response.success) {
        toast({
          title: 'Success',
          description: 'Provider deleted successfully',
        });
        await fetchProviders();
      } else {
        toast({
          title: 'Error',
          description: response.message || 'Failed to delete provider',
          variant: 'destructive',
        });
      }
    } catch (error: any) {
      console.error('Error deleting provider:', error);
      toast({
        title: 'Error',
        description: error.response?.data?.message || 'Failed to delete provider',
        variant: 'destructive',
      });
    } finally {
      setDeleteDialogOpen(false);
      setProviderToDelete(null);
    }
  };

  const openDeleteDialog = (provider: Provider) => {
    setProviderToDelete(provider);
    setDeleteDialogOpen(true);
  };

  const handleEditProvider = async (providerData: any) => {
    if (!providerToEdit) return;

    setIsUpdating(true);
    try {
      // Update provider name and other fields
      await providersService.updateProvider(providerToEdit.provider_id, {
        name: providerData.name,
        link: providerData.link || undefined,
        features: providerData.features && providerData.features.length > 0 ? providerData.features : undefined,
        founded_in: providerData.founded_in || null,
        monthly_volume: providerData.monthly_volume || null,
      });

      // Get current payment options
      const currentProvider = await providersService.getProviderById(providerToEdit.provider_id, true);
      const existingPaymentOptions = (currentProvider.success ? currentProvider.data?.paymentOptions : []) || [];

      // Map form data to API format
      const newPaymentOptions = providerData.paymentOptions.map((option: any) => ({
        payInMethod: option.payIn,
        payoutMethod: option.payOut,
        sourceCurrency: option.sourceCurrency,
        targetCurrency: option.targetCurrency,
        exchangeRate: option.exchangeRate || null,
        providerFee: option.providerFee || 0,
        payInFee: option.payInFee || 0,
        payoutFee: option.payoutFee || 0,
        totalFee: option.totalFee || 0,
        estimatedDeliveryTime: option.formattedEstimatedDelivery || null,
      }));

      // Delete existing payment options
      for (const existingOption of existingPaymentOptions) {
        if (existingOption.id) {
          await providersService.deletePaymentOption(
            providerToEdit.provider_id,
            existingOption.id
          );
        }
      }

      // Add new payment options
      for (const newOption of newPaymentOptions) {
        await providersService.addPaymentOption(providerToEdit.provider_id, newOption);
      }

      toast({
        title: 'Success',
        description: 'Provider updated successfully',
      });
      await fetchProviders();
      setIsAddDialogOpen(false);
      setProviderToEdit(null);
    } catch (error: any) {
      console.error('Error updating provider:', error);
      const errorMessage = error.response?.data?.message || 
                          (error.response?.data?.errors ? 
                            Object.values(error.response.data.errors).join(', ') : 
                            'Failed to update provider');
      toast({
        title: 'Error',
        description: errorMessage,
        variant: 'destructive',
      });
    } finally {
      setIsUpdating(false);
    }
  };

  const openEditDialog = async (provider: Provider) => {
    try {
      // Fetch full provider data with payment options
      const response = await providersService.getProviderById(provider.provider_id, true);
      if (response.success && response.data) {
        setProviderToEdit(response.data);
        setIsAddDialogOpen(true);
      } else {
        toast({
          title: 'Error',
          description: 'Failed to load provider data',
          variant: 'destructive',
        });
      }
    } catch (error: any) {
      console.error('Error fetching provider:', error);
      toast({
        title: 'Error',
        description: 'Failed to load provider data',
        variant: 'destructive',
      });
    }
  };

  const openViewDialog = async (provider: Provider) => {
    try {
      // Fetch full provider data with payment options
      const response = await providersService.getProviderById(provider.provider_id, true);
      if (response.success && response.data) {
        setProviderToView(response.data);
        setViewDialogOpen(true);
      } else {
        toast({
          title: 'Error',
          description: 'Failed to load provider data',
          variant: 'destructive',
        });
      }
    } catch (error: any) {
      console.error('Error fetching provider:', error);
      toast({
        title: 'Error',
        description: 'Failed to load provider data',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold">Providers</h1>
          <p className="text-muted-foreground mt-1">
            Manage money transfer providers and their details
          </p>
        </div>
        <Button className="btn-primary" onClick={() => setIsAddDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Provider
        </Button>
      </div>

      <Card className="card-elevated">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>All Providers</CardTitle>
              <CardDescription>
                View and manage all money transfer providers
              </CardDescription>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search providers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border border-card-border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Provider</TableHead>
                 
                  <TableHead>Exchange Rate</TableHead>
                  <TableHead>Total Fees</TableHead>
                  <TableHead>Transfer Time</TableHead>
                  <TableHead>Button Clicked Count</TableHead>
                  <TableHead>Updated At</TableHead>
               
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8">
                      <div className="flex flex-col items-center gap-2">
                        <Loader2 className="h-6 w-6 text-muted-foreground animate-spin" />
                        <p className="text-muted-foreground">Loading providers...</p>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : filteredProviders.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8">
                      <div className="flex flex-col items-center gap-2">
                        <Building2 className="h-8 w-8 text-muted-foreground" />
                        <p className="text-muted-foreground">
                          No providers found
                        </p>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredProviders.map((provider) => {
                    const firstPaymentOption = provider.paymentOptions?.[0];
                    const paymentOptionsCount = provider.paymentOptions?.length || 0;
                    
                    return (
                      <TableRow key={provider.provider_id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary-subtle rounded-lg flex items-center justify-center">
                              <span className="text-primary font-bold">
                                {provider.name.charAt(0).toUpperCase()}
                              </span>
                            </div>
                            <div>
                              <div className="font-medium">{provider.name}</div>
                              <div className="text-sm text-muted-foreground">
                                {paymentOptionsCount} payment option{paymentOptionsCount !== 1 ? 's' : ''}
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        
                        <TableCell>
                          {firstPaymentOption?.exchangeRate !== undefined && firstPaymentOption.exchangeRate !== null ? (
                            <span className="font-medium">
                              {new Intl.NumberFormat('en-US', {
                                minimumFractionDigits: 0,
                                maximumFractionDigits: 2,
                              }).format(Number(firstPaymentOption.exchangeRate))}
                            </span>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>
                        <TableCell>
                          {firstPaymentOption?.totalFee !== undefined && firstPaymentOption.totalFee !== null ? (
                            <span className="font-medium">
                              {new Intl.NumberFormat('en-US', {
                                style: 'currency',
                                currency: 'USD',
                                minimumFractionDigits: 0,
                                maximumFractionDigits: 2,
                              }).format(Number(firstPaymentOption.totalFee))}
                            </span>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>
                        <TableCell>
                          {firstPaymentOption?.estimatedDeliveryTime ? (
                            <span className="text-sm text-muted-foreground">
                              {firstPaymentOption.estimatedDeliveryTime}
                            </span>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <span className="font-medium">
                            {provider.link_count !== undefined && provider.link_count !== null 
                              ? provider.link_count.toLocaleString() 
                              : '0'}
                          </span>
                        </TableCell>
                        <TableCell>
                          {provider.updatedAt ? (
                            <div className="flex flex-col">
                              <span className="text-sm font-medium">
                                {new Date(provider.updatedAt).toLocaleDateString('en-US', {
                                  year: 'numeric',
                                  month: 'short',
                                  day: 'numeric',
                                })}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {new Date(provider.updatedAt).toLocaleTimeString('en-US', {
                                  hour: '2-digit',
                                  minute: '2-digit',
                                })}
                              </span>
                            </div>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>
                      
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => openViewDialog(provider)}
                              title="View Provider"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => openEditDialog(provider)}
                              title="Edit Provider"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => openDeleteDialog(provider)}
                              title="Delete Provider"
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <AddProviderDialog
        open={isAddDialogOpen}
        onOpenChange={(open) => {
          setIsAddDialogOpen(open);
          if (!open) {
            setProviderToEdit(null);
          }
        }}
        onSave={providerToEdit ? handleEditProvider : handleAddProvider}
        isLoading={isCreating || isUpdating}
        provider={providerToEdit}
      />

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the provider
              "{providerToDelete?.name}" and all its payment options.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteProvider}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* View Provider Dialog */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-heading">Provider Details</DialogTitle>
            <DialogDescription>
              View provider information and payment options
            </DialogDescription>
          </DialogHeader>

          {providerToView && (
            <div className="space-y-6">
              {/* Basic Provider Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Basic Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-sm text-muted-foreground">Provider Name</Label>
                    <p className="font-medium">{providerToView.name}</p>
                  </div>
                  {providerToView.link && (
                    <div className="space-y-2">
                      <Label className="text-sm text-muted-foreground">Link</Label>
                      <p className="text-sm">
                        <a 
                          href={providerToView.link} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          {providerToView.link}
                        </a>
                      </p>
                    </div>
                  )}
                  {providerToView.createdAt && (
                    <div className="space-y-2">
                      <Label className="text-sm text-muted-foreground">Created At</Label>
                      <p className="text-sm">{new Date(providerToView.createdAt).toLocaleString()}</p>
                    </div>
                  )}
                  {providerToView.updatedAt && (
                    <div className="space-y-2">
                      <Label className="text-sm text-muted-foreground">Updated At</Label>
                      <p className="text-sm">{new Date(providerToView.updatedAt).toLocaleString()}</p>
                    </div>
                  )}
                  {providerToView.founded_in && (
                    <div className="space-y-2">
                      <Label className="text-sm text-muted-foreground">Founded In</Label>
                      <p className="text-sm">{providerToView.founded_in}</p>
                    </div>
                  )}
                  {providerToView.monthly_volume && (
                    <div className="space-y-2">
                      <Label className="text-sm text-muted-foreground">Monthly Volume</Label>
                      <p className="text-sm">{providerToView.monthly_volume}</p>
                    </div>
                  )}
                  <div className="space-y-2">
                    <Label className="text-sm text-muted-foreground">Button Clicked Count</Label>
                    <p className="text-sm font-medium">
                      {providerToView.link_count !== undefined && providerToView.link_count !== null 
                        ? providerToView.link_count.toLocaleString() 
                        : '0'}
                    </p>
                  </div>
                  {providerToView.features && providerToView.features.length > 0 && (
                    <div className="space-y-2">
                      <Label className="text-sm text-muted-foreground">Features</Label>
                      <div className="flex flex-wrap gap-2">
                        {providerToView.features.map((feature, index) => (
                          <Badge key={index} variant="secondary">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Payment Options */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    Payment Options ({providerToView.paymentOptions?.length || 0})
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {providerToView.paymentOptions && providerToView.paymentOptions.length > 0 ? (
                    providerToView.paymentOptions.map((option, index) => (
                      <Card key={option.id || index} className="border-2">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-base">
                            Payment Option {index + 1}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <Label className="text-xs text-muted-foreground">Pay In Method</Label>
                              <p className="font-medium">{option.payInMethod}</p>
                            </div>
                            <div className="space-y-1">
                              <Label className="text-xs text-muted-foreground">Pay Out Method</Label>
                              <p className="font-medium">{option.payoutMethod}</p>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <Label className="text-xs text-muted-foreground">Source Currency</Label>
                              <p className="font-medium">{option.sourceCurrency}</p>
                            </div>
                            <div className="space-y-1">
                              <Label className="text-xs text-muted-foreground">Target Currency</Label>
                              <p className="font-medium">{option.targetCurrency}</p>
                            </div>
                          </div>

                          {option.exchangeRate !== undefined && option.exchangeRate !== null && (
                            <div className="space-y-1">
                              <Label className="text-xs text-muted-foreground">Exchange Rate</Label>
                              <p className="font-medium">
                                {new Intl.NumberFormat('en-US', {
                                  minimumFractionDigits: 0,
                                  maximumFractionDigits: 2,
                                }).format(Number(option.exchangeRate))}
                              </p>
                            </div>
                          )}

                          <Separator />

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="space-y-1">
                              <Label className="text-xs text-muted-foreground">Provider Fee</Label>
                              <p className="font-medium">
                                {new Intl.NumberFormat('en-US', {
                                  style: 'currency',
                                  currency: 'USD',
                                  minimumFractionDigits: 0,
                                  maximumFractionDigits: 2,
                                }).format(Number(option.providerFee || 0))}
                              </p>
                            </div>
                            <div className="space-y-1">
                              <Label className="text-xs text-muted-foreground">Pay In Fee</Label>
                              <p className="font-medium">
                                {new Intl.NumberFormat('en-US', {
                                  style: 'currency',
                                  currency: 'USD',
                                  minimumFractionDigits: 0,
                                  maximumFractionDigits: 2,
                                }).format(Number(option.payInFee || 0))}
                              </p>
                            </div>
                            <div className="space-y-1">
                              <Label className="text-xs text-muted-foreground">Payout Fee</Label>
                              <p className="font-medium">
                                {new Intl.NumberFormat('en-US', {
                                  style: 'currency',
                                  currency: 'USD',
                                  minimumFractionDigits: 0,
                                  maximumFractionDigits: 2,
                                }).format(Number(option.payoutFee || 0))}
                              </p>
                            </div>
                            <div className="space-y-1">
                              <Label className="text-xs text-muted-foreground">Total Fee</Label>
                              <p className="font-medium">
                                {new Intl.NumberFormat('en-US', {
                                  style: 'currency',
                                  currency: 'USD',
                                  minimumFractionDigits: 0,
                                  maximumFractionDigits: 2,
                                }).format(Number(option.totalFee || 0))}
                              </p>
                            </div>
                          </div>

                          {option.estimatedDeliveryTime && (
                            <div className="space-y-1">
                              <Label className="text-xs text-muted-foreground">Estimated Delivery</Label>
                              <p className="font-medium">{option.estimatedDeliveryTime}</p>
                            </div>
                          )}

                        </CardContent>
                      </Card>
                    ))
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <p>No payment options available</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setViewDialogOpen(false)}
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

