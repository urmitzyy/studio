
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Wallet, Receipt, Home, User } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { icon: Home, label: 'Home', href: '/dashboard' },
    { icon: Receipt, label: 'Submit', href: '/submit-receipt' },
    { icon: Wallet, label: 'Wallet', href: '/dashboard' },
  ];

  if (pathname === '/') return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t md:top-0 md:bottom-auto md:bg-white/80 md:backdrop-blur-md">
      <div className="max-w-screen-xl mx-auto px-4 h-16 flex items-center justify-between md:justify-start md:gap-8">
        <Link href="/dashboard" className="hidden md:flex items-center gap-2 font-bold text-primary text-xl mr-4">
          <div className="w-8 h-8 bg-primary text-white rounded-lg flex items-center justify-center">R</div>
          <span>Robinsons Perks</span>
        </Link>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex flex-col md:flex-row items-center gap-1 md:gap-2 px-3 py-2 rounded-lg transition-colors",
                isActive 
                  ? "text-secondary font-semibold md:bg-secondary/10" 
                  : "text-muted-foreground hover:text-primary"
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] md:text-sm font-medium">{item.label}</span>
            </Link>
          );
        })}

        <div className="md:ml-auto">
          <Link href="/" className="flex flex-col md:flex-row items-center gap-1 md:gap-2 px-3 py-2 text-muted-foreground hover:text-primary">
            <User className="w-5 h-5" />
            <span className="text-[10px] md:text-sm font-medium">Profile</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
