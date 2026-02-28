
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ShoppingBag, Star, ShieldCheck } from 'lucide-react';
import Image from 'next/image';

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate auth delay
    setTimeout(() => {
      router.push('/dashboard');
    }, 800);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <div className="hidden md:flex flex-1 bg-primary text-white p-12 flex-col justify-between relative overflow-hidden">
        <div className="z-10">
          <div className="flex items-center gap-2 mb-8">
             <div className="w-10 h-10 bg-white text-primary rounded-xl flex items-center justify-center font-bold text-2xl">R</div>
             <h1 className="text-3xl font-bold tracking-tight">Robinsons Perks</h1>
          </div>
          <h2 className="text-5xl font-extrabold leading-tight max-w-lg mb-6">
            Turn your receipts into rewards.
          </h2>
          <p className="text-xl text-white/80 max-w-md">
            The exclusive perks app for Robinsons Mall shoppers. Scan, claim, and save on your next shopping spree.
          </p>
        </div>
        
        <div className="grid grid-cols-2 gap-8 z-10">
          <div className="flex items-center gap-4">
            <div className="bg-white/10 p-3 rounded-full"><Star className="w-6 h-6" /></div>
            <p className="font-medium">Exclusive Vouchers</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-white/10 p-3 rounded-full"><ShoppingBag className="w-6 h-6" /></div>
            <p className="font-medium">Mall-wide Rewards</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-white/10 p-3 rounded-full"><ShieldCheck className="w-6 h-6" /></div>
            <p className="font-medium">Secure & Fast</p>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />
      </div>

      <div className="flex-1 flex items-center justify-center p-6 bg-background">
        <div className="w-full max-w-md">
          <div className="md:hidden flex items-center justify-center gap-2 mb-8">
             <div className="w-8 h-8 bg-primary text-white rounded-lg flex items-center justify-center font-bold text-lg">R</div>
             <h1 className="text-2xl font-bold text-primary">Robinsons Perks</h1>
          </div>

          <Card className="border-none shadow-xl">
            <Tabs defaultValue="login" className="w-full">
              <CardHeader className="text-center">
                <TabsList className="grid w-full grid-cols-2 mb-4">
                  <TabsTrigger value="login">Login</TabsTrigger>
                  <TabsTrigger value="register">Register</TabsTrigger>
                </TabsList>
                <CardTitle className="text-2xl">Welcome back</CardTitle>
                <CardDescription>Enter your credentials to access your rewards</CardDescription>
              </CardHeader>
              <CardContent>
                <TabsContent value="login">
                  <form onSubmit={handleAuth} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email address</Label>
                      <Input id="email" type="email" placeholder="name@example.com" required />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="password">Password</Label>
                        <Button variant="link" size="sm" className="px-0 h-auto text-secondary">Forgot password?</Button>
                      </div>
                      <Input id="password" type="password" required />
                    </div>
                    <Button type="submit" className="w-full h-11 text-lg" disabled={isLoading}>
                      {isLoading ? "Authenticating..." : "Login"}
                    </Button>
                  </form>
                </TabsContent>
                <TabsContent value="register">
                   <form onSubmit={handleAuth} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="fullname">Full Name</Label>
                      <Input id="fullname" placeholder="Juan Dela Cruz" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="reg-email">Email address</Label>
                      <Input id="reg-email" type="email" placeholder="name@example.com" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="reg-password">Password</Label>
                      <Input id="reg-password" type="password" required />
                    </div>
                    <Button type="submit" className="w-full h-11 text-lg" disabled={isLoading}>
                      {isLoading ? "Creating account..." : "Register"}
                    </Button>
                  </form>
                </TabsContent>
              </CardContent>
            </Tabs>
          </Card>
          <p className="text-center text-sm text-muted-foreground mt-8 px-8 leading-relaxed">
            By continuing, you agree to our <span className="underline cursor-pointer">Terms of Service</span> and <span className="underline cursor-pointer">Privacy Policy</span>.
          </p>
        </div>
      </div>
    </div>
  );
}
