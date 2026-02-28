
'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getVouchers, redeemVoucher, Voucher } from '@/lib/voucher-store';
import { ChevronLeft, QrCode, Copy, Check, Clock, ShieldCheck, MapPin } from 'lucide-react';
import Link from 'next/link';

export default function VoucherDetails() {
  const { id } = useParams();
  const router = useRouter();
  const [voucher, setVoucher] = useState<Voucher | null>(null);
  const [isRedeeming, setIsRedeeming] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const found = getVouchers().find(v => v.id === id);
    if (found) setVoucher(found);
  }, [id]);

  const handleRedeem = () => {
    setIsRedeeming(true);
    // Simulate API call
    setTimeout(() => {
      redeemVoucher(id as string);
      const found = getVouchers().find(v => v.id === id);
      if (found) setVoucher(found);
      setIsRedeeming(false);
    }, 1500);
  };

  const copyCode = () => {
    if (voucher) {
      navigator.clipboard.writeText(voucher.redemptionCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!voucher) return null;

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0 md:pt-20">
      <Navbar />

      <main className="max-w-screen-sm mx-auto px-4 py-8">
        <Link href="/dashboard" className="flex items-center gap-2 text-muted-foreground hover:text-primary mb-6 transition-colors">
          <ChevronLeft className="w-5 h-5" />
          <span>Back to Wallet</span>
        </Link>

        <Card className="border-none shadow-2xl overflow-hidden rounded-3xl">
          <div className="bg-primary p-8 text-white text-center relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-secondary/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-xl" />
            
            <Badge className="mb-4 bg-secondary/20 text-secondary border-none hover:bg-secondary/30">
              {voucher.type} Exclusive
            </Badge>
            <h2 className="text-4xl font-extrabold mb-1">₱{voucher.amount} OFF</h2>
            <p className="text-white/80 font-medium">{voucher.storeName}</p>
          </div>

          <div className="bg-white px-8 pt-10 pb-12 flex flex-col items-center">
            {voucher.status === 'active' ? (
              <>
                <div className="bg-background p-6 rounded-3xl mb-8 border-2 border-primary/5 shadow-inner">
                  {/* Mock QR Code UI */}
                  <div className="w-48 h-48 bg-white p-2 rounded-xl flex items-center justify-center relative overflow-hidden group">
                     <QrCode className="w-40 h-40 text-primary opacity-90" />
                     <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors cursor-pointer flex items-center justify-center">
                        <div className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                           <ShieldCheck className="w-6 h-6 text-primary" />
                        </div>
                     </div>
                  </div>
                </div>

                <div className="w-full space-y-4 mb-10">
                  <div className="bg-background rounded-xl p-4 flex items-center justify-between border">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase font-bold tracking-tight">Redemption Code</p>
                      <p className="font-mono text-lg font-bold text-primary">{voucher.redemptionCode}</p>
                    </div>
                    <Button variant="ghost" size="icon" onClick={copyCode}>
                      {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
                    </Button>
                  </div>

                  <div className="flex flex-col gap-3 pt-4 border-t">
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>Expires on {voucher.expiryDate}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>Valid at all Robinsons {voucher.storeName} branches</span>
                    </div>
                  </div>
                </div>

                <Button 
                  className="w-full h-14 text-xl rounded-2xl shadow-lg shadow-primary/20" 
                  onClick={handleRedeem}
                  disabled={isRedeeming}
                >
                  {isRedeeming ? "Processing..." : "Mark as Redeemed"}
                </Button>
                <p className="text-xs text-center text-muted-foreground mt-4 italic">
                  Show this screen to the store personnel during checkout to apply your discount.
                </p>
              </>
            ) : (
              <div className="text-center py-10 w-full animate-in zoom-in duration-300">
                <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="w-12 h-12" />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-2">Successfully Redeemed</h3>
                <p className="text-muted-foreground mb-8">This voucher was used on {new Date().toLocaleDateString()}.</p>
                <Button variant="outline" className="w-full h-12" onClick={() => router.push('/dashboard')}>
                  Return to Wallet
                </Button>
              </div>
            )}
          </div>
        </Card>

        <section className="mt-12">
          <h4 className="font-bold text-primary mb-4">Terms & Conditions</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <span className="font-bold text-primary">1.</span>
              Valid only for a single transaction at any Robinsons {voucher.storeName} store.
            </li>
            <li className="flex gap-2">
              <span className="font-bold text-primary">2.</span>
              Not convertible to cash or other items.
            </li>
            <li className="flex gap-2">
              <span className="font-bold text-primary">3.</span>
              Cannot be used in conjunction with other promos or government-mandated discounts (PWD/Senior).
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
