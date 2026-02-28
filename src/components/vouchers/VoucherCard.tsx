
'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Voucher } from '@/lib/voucher-store';
import { Calendar, Tag, ChevronRight } from 'lucide-react';
import Link from 'next/link';

interface VoucherCardProps {
  voucher: Voucher;
}

export function VoucherCard({ voucher }: VoucherCardProps) {
  const isRedeemed = voucher.status === 'redeemed';

  return (
    <Card className="voucher-card overflow-hidden border-none shadow-md">
      <div className="relative h-24 bg-gradient-to-r from-primary to-primary/80 flex items-center px-6 overflow-hidden">
        <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full" />
        <div className="z-10 text-white">
          <p className="text-xs font-medium opacity-80 uppercase tracking-wider">{voucher.type}</p>
          <h3 className="text-2xl font-bold">₱{voucher.amount} OFF</h3>
        </div>
      </div>
      <CardContent className="p-5 flex flex-col gap-3">
        <div>
          <h4 className="font-semibold text-primary truncate">{voucher.storeName}</h4>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
            <Calendar className="w-3 h-3" />
            <span>Expires: {voucher.expiryDate}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-2">
          <Badge variant={isRedeemed ? 'outline' : 'secondary'} className={isRedeemed ? 'opacity-50' : 'bg-secondary/20 text-secondary'}>
            {isRedeemed ? 'Redeemed' : 'Ready to use'}
          </Badge>
          <Link href={`/vouchers/${voucher.id}`}>
            <Button variant="ghost" size="sm" className="text-secondary hover:text-secondary hover:bg-secondary/10 gap-1" disabled={isRedeemed}>
              Details <ChevronRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
