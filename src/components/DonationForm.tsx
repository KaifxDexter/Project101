'use client';

import { useState } from 'react';
import { handleDonation } from '@/app/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Sparkles } from 'lucide-react';

const presetAmounts = [10, 25, 50, 100];

export default function DonationForm({ campaignName }: { campaignName: string }) {
  const [amount, setAmount] = useState<number | string>('');

  const handlePresetClick = (presetAmount: number) => {
    setAmount(presetAmount);
  };
  
  const formAction = handleDonation.bind(null, campaignName);

  return (
    <Card className="bg-primary/5 border-primary/10">
      <CardHeader>
        <CardTitle className="font-headline text-xl text-primary">Make a Donation</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={formAction}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
            {presetAmounts.map((pa) => (
              <Button
                key={pa}
                type="button"
                variant={amount === pa ? 'default' : 'secondary'}
                className={cn('h-14 text-lg font-bold', amount === pa && 'bg-accent text-accent-foreground hover:bg-accent/90')}
                onClick={() => handlePresetClick(pa)}
              >
                ${pa}
              </Button>
            ))}
          </div>
          
          <div className="mb-4">
            <Label htmlFor="custom-amount" className="sr-only">Custom Amount</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg text-muted-foreground">$</span>
              <Input
                id="custom-amount"
                name="amount"
                type="number"
                placeholder="Or enter custom amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="h-14 pl-8 text-lg"
                required
              />
            </div>
          </div>
          
          <div className="mb-6">
            <Label htmlFor="donor-name">Your Name</Label>
            <Input 
                id="donor-name" 
                name="donorName" 
                placeholder="Enter your name" 
                className="h-12"
                defaultValue="Anonymous Giver"
                required
            />
          </div>

          <Button type="submit" size="lg" className="w-full h-14 text-lg font-bold">
            <Sparkles className="mr-2 h-5 w-5" />
            Donate Now
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
