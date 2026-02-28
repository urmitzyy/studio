
'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Upload, Camera, FileText, CheckCircle2, AlertCircle, Loader2, Sparkles, X } from 'lucide-react';
import { extractAndValidateReceipt, ReceiptOutput } from '@/ai/flows/receipt-data-extraction-and-validation';
import { saveVoucher, Voucher } from '@/lib/voucher-store';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

export default function SubmitReceipt() {
  const router = useRouter();
  const [image, setImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<ReceiptOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const resetForm = () => {
    setImage(null);
    setResult(null);
    setError(null);
  };

  const handleSubmit = async () => {
    if (!image) return;

    setIsProcessing(true);
    setError(null);

    try {
      const data = await extractAndValidateReceipt({ photoDataUri: image });
      setResult(data);

      if (data.isRobinsonsMallReceipt) {
        // Mock voucher generation logic
        // 10% of total amount back as voucher, min 50 PHP
        const voucherAmount = Math.max(50, Math.floor(data.totalAmount * 0.1));
        
        const newVoucher: Voucher = {
          id: `v-${Date.now()}`,
          storeName: data.storeName,
          amount: voucherAmount,
          type: 'Grocery',
          expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          redemptionCode: `RP-${Math.random().toString(36).substring(7).toUpperCase()}`,
          status: 'active',
        };
        
        saveVoucher(newVoucher);
      }
    } catch (err) {
      setError('An error occurred while parsing the receipt. Please try again with a clearer image.');
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0 md:pt-20">
      <Navbar />

      <main className="max-w-screen-md mx-auto px-4 py-8">
        <div className="flex flex-col items-center text-center mb-8">
          <div className="bg-secondary/10 p-3 rounded-2xl mb-4">
            <Sparkles className="w-8 h-8 text-secondary" />
          </div>
          <h2 className="text-3xl font-bold text-primary">Claim Your Reward</h2>
          <p className="text-muted-foreground mt-2">Upload a photo of your Robinsons Mall receipt to unlock exclusive perks.</p>
        </div>

        <Card className="border-none shadow-xl overflow-hidden">
          {!image ? (
            <div 
              className="p-12 flex flex-col items-center justify-center cursor-pointer hover:bg-secondary/5 transition-colors group"
              onClick={() => fileInputRef.current?.click()}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                className="hidden" 
                accept="image/*" 
              />
              <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Upload className="w-10 h-10 text-primary" />
              </div>
              <h4 className="text-xl font-semibold text-primary">Select Receipt Image</h4>
              <p className="text-muted-foreground mt-2">Tap to browse or take a photo</p>
              <div className="flex gap-4 mt-8">
                <Button variant="outline" className="gap-2"><Camera className="w-4 h-4" /> Camera</Button>
                <Button variant="outline" className="gap-2"><FileText className="w-4 h-4" /> Gallery</Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col">
              <div className="relative aspect-[3/4] max-h-[400px] w-full bg-black flex items-center justify-center">
                 <img src={image} alt="Receipt Preview" className="h-full w-auto object-contain" />
                 {!isProcessing && !result && (
                   <Button 
                    variant="destructive" 
                    size="icon" 
                    className="absolute top-4 right-4 rounded-full" 
                    onClick={resetForm}
                   >
                     <X className="w-4 h-4" />
                   </Button>
                 )}
              </div>

              <CardContent className="p-8">
                {!result && !isProcessing && (
                   <Button className="w-full h-12 text-lg" onClick={handleSubmit}>
                    Scan Receipt
                  </Button>
                )}

                {isProcessing && (
                  <div className="flex flex-col items-center justify-center py-8">
                    <Loader2 className="w-12 h-12 text-secondary animate-spin mb-4" />
                    <p className="font-semibold text-primary text-xl">Analyzing Receipt...</p>
                    <p className="text-muted-foreground text-center mt-2">Our AI is extracting details from your Robinsons receipt.</p>
                  </div>
                )}

                {result && (
                  <div className="space-y-6 animate-in fade-in duration-500">
                    {result.isRobinsonsMallReceipt ? (
                      <div className="bg-green-50 border border-green-200 p-6 rounded-xl">
                        <div className="flex items-center gap-3 text-green-700 mb-4">
                          <CheckCircle2 className="w-6 h-6" />
                          <h4 className="text-xl font-bold">Receipt Validated!</h4>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-green-600 font-medium opacity-70">STORE</p>
                            <p className="text-green-900 font-bold text-base">{result.storeName}</p>
                          </div>
                          <div>
                            <p className="text-green-600 font-medium opacity-70">TOTAL AMOUNT</p>
                            <p className="text-green-900 font-bold text-base">₱{result.totalAmount.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-green-600 font-medium opacity-70">DATE</p>
                            <p className="text-green-900 font-bold text-base">{result.date}</p>
                          </div>
                        </div>
                        <div className="mt-6 p-4 bg-white rounded-lg border border-green-100 flex items-center justify-between">
                          <div>
                            <p className="text-xs text-muted-foreground uppercase font-semibold">New Voucher Unlocked</p>
                            <p className="text-primary font-bold text-lg">₱{Math.max(50, Math.floor(result.totalAmount * 0.1))} OFF Reward</p>
                          </div>
                          <Button size="sm" onClick={() => router.push('/dashboard')}>Go to Wallet</Button>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-red-50 border border-red-200 p-6 rounded-xl">
                         <div className="flex items-center gap-3 text-red-700 mb-4">
                          <AlertCircle className="w-6 h-6" />
                          <h4 className="text-xl font-bold">Validation Failed</h4>
                        </div>
                        <p className="text-red-800 mb-4">Sorry, this receipt could not be validated as a Robinsons Mall purchase.</p>
                        {result.reasonsForRejection && (
                          <ul className="space-y-2">
                            {result.reasonsForRejection.map((reason, i) => (
                              <li key={i} className="flex items-center gap-2 text-sm text-red-600">
                                <div className="w-1 h-1 bg-red-600 rounded-full" />
                                {reason}
                              </li>
                            ))}
                          </ul>
                        )}
                        <Button variant="outline" className="w-full mt-6 border-red-200 text-red-700 hover:bg-red-100" onClick={resetForm}>Try Another Receipt</Button>
                      </div>
                    )}
                  </div>
                )}

                {error && (
                  <Alert variant="destructive" className="mt-4">
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </div>
          )}
        </Card>
      </main>
    </div>
  );
}
