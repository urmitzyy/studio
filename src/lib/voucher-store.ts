
export type Voucher = {
  id: string;
  storeName: string;
  amount: number;
  type: 'Fashion' | 'Food' | 'Grocery' | 'Lifestyle';
  expiryDate: string;
  redemptionCode: string;
  status: 'active' | 'redeemed' | 'expired';
};

const INITIAL_VOUCHERS: Voucher[] = [
  {
    id: 'v1',
    storeName: 'Robinsons Department Store',
    amount: 100,
    type: 'Fashion',
    expiryDate: '2025-12-31',
    redemptionCode: 'ROB-100-FASH',
    status: 'active',
  },
  {
    id: 'v2',
    storeName: 'Handyman Do it Best',
    amount: 50,
    type: 'Lifestyle',
    expiryDate: '2025-06-30',
    redemptionCode: 'HDY-050-LIFE',
    status: 'active',
  },
];

export function getVouchers(): Voucher[] {
  if (typeof window === 'undefined') return INITIAL_VOUCHERS;
  const stored = localStorage.getItem('robinsons_vouchers');
  return stored ? JSON.parse(stored) : INITIAL_VOUCHERS;
}

export function saveVoucher(voucher: Voucher) {
  const vouchers = getVouchers();
  const updated = [voucher, ...vouchers];
  localStorage.setItem('robinsons_vouchers', JSON.stringify(updated));
}

export function redeemVoucher(id: string) {
  const vouchers = getVouchers();
  const updated = vouchers.map(v => v.id === id ? { ...v, status: 'redeemed' as const } : v);
  localStorage.setItem('robinsons_vouchers', JSON.stringify(updated));
}
