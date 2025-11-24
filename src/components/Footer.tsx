import React from 'react';
import Link from 'next/link';

export const Footer = () => {
  return (
    <footer className="bg-card border-t border-card-border py-16 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold">W</span>
              </div>
              <span className="text-xl font-heading font-bold">Woovelt</span>
            </div>
            <p className="text-muted-foreground text-sm">
              The smart way to compare and send money internationally.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Compare</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/money-transfer" className="hover:text-foreground">Money Transfer</Link></li>
              <li><Link href="/exchange-rates" className="hover:text-foreground">Exchange Rates</Link></li>
              <li><Link href="/transfer-fees-calculator" className="hover:text-foreground">Transfer Fees Calculator</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/contact" className="hover:text-foreground">Contact Us</Link></li>
              <li><Link href="/how-it-works" className="hover:text-foreground">How it Works</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-foreground">About Us</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-foreground">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service" className="hover:text-foreground">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-card-border mt-12 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Woovelt. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}; 