
"use client";

import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, Clock, Shield, ChevronRight, CreditCard, Building2, Smartphone, Banknote, BarChart3, LineChart } from 'lucide-react';

interface ProviderData {
  id: string;
  name: string;
  logo: string;
  rating: number;
  totalReviews: number;
  exchangeRate: number;
  totalFees: number;
  transferTime: string;
  recipientReceives: number;
  youSave: number;
  features: string[];
  isRecommended?: boolean;
}

interface ProviderCardProps {
  provider: ProviderData;
  onClick?: () => void;
}

export const ProviderCard: React.FC<ProviderCardProps> = ({ provider, onClick }) => {
  return (
    <Card className={`card-provider hover-lift cursor-pointer ${provider.isRecommended ? 'ring-2 ring-success' : ''}`} onClick={onClick}>
      {provider.isRecommended && (
        <div className="absolute -top-3 left-4">
          <Badge className="bg-success text-success-foreground font-medium">
            ⭐ Woovelt's Choice
          </Badge>
        </div>
      )}
      
      <CardHeader className="pb-3 px-4 md:px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 md:gap-3 flex-1 min-w-0">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-background-subtle rounded-lg flex items-center justify-center border flex-shrink-0">
              <span className="text-lg md:text-xl font-bold text-primary">{provider.logo}</span>
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-heading font-semibold text-base md:text-lg truncate">{provider.name}</h3>
              <div className="flex items-center gap-1">
                <Star className="h-3 w-3 md:h-4 md:w-4 fill-current text-warning flex-shrink-0" />
                <span className="font-medium text-xs md:text-sm">{provider.rating}</span>
                <span className="text-muted-foreground text-xs hidden sm:inline">
                  ({provider.totalReviews.toLocaleString()} reviews)
                </span>
              </div>
            </div>
          </div>
          <ChevronRight className="h-4 w-4 md:h-5 md:w-5 text-muted-foreground flex-shrink-0" />
        </div>
      </CardHeader>

      <CardContent className="space-y-3 md:space-y-4 px-4 md:px-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-2 md:gap-4">
          <div className="text-center p-2 md:p-3 bg-background-subtle rounded-lg">
            <div className="text-lg md:text-2xl font-heading font-bold text-success">
              ${provider.recipientReceives.toLocaleString()}
            </div>
            <div className="text-xs md:text-sm text-muted-foreground">Recipient gets</div>
          </div>
          <div className="text-center p-2 md:p-3 bg-success-subtle rounded-lg">
            <div className="text-lg md:text-2xl font-heading font-bold text-success">
              ${provider.youSave}
            </div>
            <div className="text-xs md:text-sm text-success">You save</div>
          </div>
        </div>

        {/* Details */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground text-xs md:text-sm">Exchange rate</span>
            <span className="font-medium text-xs md:text-sm">{provider.exchangeRate.toFixed(4)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground text-xs md:text-sm">Total fees</span>
            <span className="font-medium text-xs md:text-sm">${provider.totalFees}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground text-xs md:text-sm">Transfer time</span>
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3 md:h-4 md:w-4 text-muted-foreground" />
              <span className="font-medium text-xs md:text-sm">{provider.transferTime}</span>
            </div>
          </div>
        </div>

        {/* Payment Methods Icons */}
        <div className="flex items-center gap-2">
          <div className="text-xs text-muted-foreground">Methods:</div>
          <div className="flex gap-1">
            {provider.features.includes('Bank transfer') && (
              <div className="p-1 bg-accent rounded" title="Bank Transfer">
                <Building2 className="h-3 w-3" />
              </div>
            )}
            {provider.features.includes('Debit card') && (
              <div className="p-1 bg-accent rounded" title="Debit Card">
                <CreditCard className="h-3 w-3" />
              </div>
            )}
            {provider.features.includes('Mobile wallet') && (
              <div className="p-1 bg-accent rounded" title="Mobile Wallet">
                <Smartphone className="h-3 w-3" />
              </div>
            )}
            {provider.features.includes('Cash pickup') && (
              <div className="p-1 bg-accent rounded" title="Cash Pickup">
                <Banknote className="h-3 w-3" />
              </div>
            )}
            {provider.features.includes('Express delivery') && (
              <div className="p-1 bg-accent rounded" title="Express Delivery">
                <Clock className="h-3 w-3" />
              </div>
            )}
          </div>
        </div>

        {/* Trend Charts */}
        <div className="grid grid-cols-2 gap-2 p-3 bg-background-subtle rounded-lg">
          <div className="text-center">
            <div className="h-16 w-full bg-gradient-to-r from-primary/20 to-success/20 rounded flex items-end justify-center gap-1 p-1 mb-1">
              {[...Array(7)].map((_, i) => (
                <div 
                  key={i} 
                  className={`w-2 bg-primary rounded-t ${i === 6 ? 'h-12' : `h-${2 + (i % 4) * 2}`}`}
                  style={{height: `${20 + (i % 4) * 10}px`}}
                />
              ))}
            </div>
            <div className="text-xs text-muted-foreground font-medium">Rate Trend ↗</div>
          </div>
          <div className="text-center">
            <div className="h-16 w-full bg-gradient-to-r from-accent/20 to-warning/20 rounded flex items-end justify-center gap-1 p-1 mb-1">
              {[...Array(7)].map((_, i) => (
                <div 
                  key={i} 
                  className={`w-2 bg-accent rounded-t ${i === 6 ? 'h-8' : `h-${3 + (i % 3) * 2}`}`}
                  style={{height: `${15 + (i % 3) * 8}px`}}
                />
              ))}
            </div>
            <div className="text-xs text-muted-foreground font-medium">Fee History ↘</div>
          </div>
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-1 md:gap-2">
          {provider.features.slice(0, 2).map((feature, index) => (
            <Badge key={index} variant="secondary" className="text-xs px-2 py-1">
              {feature}
            </Badge>
          ))}
        </div>

        {/* Security Badge */}
        <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground">
          <Shield className="h-3 w-3 md:h-4 md:w-4" />
          <span>Regulated & Secure</span>
        </div>

        <Button
          className="w-full btn-primary text-sm md:text-base"
          size="sm"
          onClick={(e) => {
            e.stopPropagation(); // Prevent card click from firing
            if (onClick) onClick();
          }}
        >
          View Details & Send
        </Button>
      </CardContent>
    </Card>
  );
};
