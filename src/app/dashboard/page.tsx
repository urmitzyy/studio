
'use client';

import { useEffect, useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { VoucherCard } from '@/components/vouchers/VoucherCard';
import { getVouchers, Voucher } from '@/lib/voucher-store';
import { Button } from '@/components/ui/button';
import { Plus, Ticket, ArrowRight, History, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Dashboard() {
  const [vouchers, setVouchers] = useState<Voucher[]>([]);
  const [activeTab, setActiveTab] = useState<'active' | 'redeemed'>('active');

  useEffect(() => {
    setVouchers(getVouchers());
  }, []);

  const filteredVouchers = vouchers.filter(v => 
    activeTab === 'active' ? v.status === 'active' : v.status === 'redeemed'
  );

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0 md:pt-20">
      <Navbar />
      
      <main className="max-w-screen-xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="mb-12 relative rounded-2xl overflow-hidden h-48 md:h-64 flex items-center">
          <img 
            src={PlaceHolderImages.find(i => i.id === 'mall-hero')?.imageUrl} 
            alt="Mall Hero" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-transparent" />
          <div className="relative z-10 px-8 text-white max-w-lg">
            <h2 className="text-2xl md:text-4xl font-bold mb-2">Hello, Shopper!</h2>
            <p className="text-white/80 mb-6 text-sm md:text-base">Ready to claim some rewards? Upload your latest Robinsons receipt to get started.</p>
            <Link href="/submit-receipt">
              <Button className="bg-secondary hover:bg-secondary/90 text-white gap-2">
                <Plus className="w-4 h-4" /> Claim New Voucher
              </Button>
            </Link>
          </div>
        </section>

        {/* Wallet Section */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="bg-primary/5 p-2 rounded-lg">
                <Ticket className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary">Your Wallet</h3>
                <p className="text-sm text-muted-foreground">{vouchers.filter(v => v.status === 'active').length} active vouchers available</p>
              </div>
            </div>

            <div className="flex bg-white rounded-lg p-1 border shadow-sm">
              <Button 
                variant={activeTab === 'active' ? 'secondary' : 'ghost'} 
                size="sm" 
                onClick={() => setActiveTab('active')}
                className="rounded-md px-4"
              >
                Active
              </Button>
              <Button 
                variant={activeTab === 'redeemed' ? 'secondary' : 'ghost'} 
                size="sm" 
                onClick={() => setActiveTab('redeemed')}
                className="rounded-md px-4"
              >
                Redeemed
              </Button>
            </div>
          </div>

          {filteredVouchers.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVouchers.map((voucher) => (
                <VoucherCard key={voucher.id} voucher={voucher} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-muted">
              <div className="bg-muted/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-muted-foreground">
                <History className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-semibold text-primary">No vouchers found</h4>
              <p className="text-muted-foreground max-w-xs mx-auto mt-2">
                {activeTab === 'active' 
                  ? "You don't have any active vouchers yet. Start shopping at Robinsons!" 
                  : "You haven't redeemed any vouchers yet."}
              </p>
              {activeTab === 'active' && (
                <Link href="/submit-receipt">
                  <Button variant="link" className="mt-4 text-secondary gap-1">
                    Submit a receipt <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              )}
            </div>
          )}
        </section>

        {/* Promo Banner */}
        <section className="mt-16 bg-white p-8 rounded-2xl shadow-sm border flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="bg-secondary/10 p-5 rounded-2xl">
              <ShoppingBag className="w-10 h-10 text-secondary" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-primary">Limited Time Offer</h4>
              <p className="text-muted-foreground">Double rewards points for every receipt scanned from Robinsons Department Store this weekend!</p>
            </div>
          </div>
          <Button variant="outline" className="border-secondary text-secondary hover:bg-secondary/10 px-8">View Details</Button>
        </section>
      </main>
    </div>
  );
}
