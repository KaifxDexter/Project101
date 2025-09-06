
'use client';
import type { Campaign, Donation } from '@/lib/types';
import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import Image from 'next/image';
import { Share2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function CampaignCard({ campaign }: { campaign: Campaign }) {
  const [donationAmount, setDonationAmount] = useState('');
  const [isDonationDialogOpen, setIsDonationDialogOpen] = useState(false);
  const router = useRouter();

  const handleDonateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = Number(donationAmount);
    if (amount <= 0) return;

    // Save donation to history
    const storedHistory = localStorage.getItem('donationHistory');
    const history: Donation[] = storedHistory ? JSON.parse(storedHistory) : [];
    const newDonation: Donation = {
      id: new Date().toISOString(),
      campaignId: campaign.id,
      campaignTitle: campaign.title,
      amount: amount,
      date: new Date().toISOString(),
    };
    localStorage.setItem('donationHistory', JSON.stringify([newDonation, ...history]));
    
    // Update campaign amount
    const storedCampaigns = localStorage.getItem('campaigns');
    if (storedCampaigns) {
        const campaigns: Campaign[] = JSON.parse(storedCampaigns);
        const updatedCampaigns = campaigns.map(c => 
            c.id === campaign.id ? {...c, currentAmount: c.currentAmount + amount} : c
        );
        localStorage.setItem('campaigns', JSON.stringify(updatedCampaigns));
    }


    setIsDonationDialogOpen(false);
    router.push(`/thank-you?amount=${amount}&campaignTitle=${encodeURIComponent(campaign.title)}`);
  };

  const progress = (campaign.currentAmount / campaign.goal) * 100;

  return (
    <Card className="w-full h-full flex flex-col overflow-hidden bg-black campaign-card-border">
      <div className="relative h-48 w-full">
        <Image
          src={campaign.imageUrl}
          alt={campaign.title}
          fill
          style={{ objectFit: 'cover' }}
          data-ai-hint={campaign.imageHint}
        />
      </div>
      <CardContent className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-bold mb-2 text-white">{campaign.title}</h3>

        <div className="my-4">
          <Progress value={progress} className="h-2" />
          <div className="flex justify-between text-sm mt-1 text-white">
            <span>Raised: ₹{campaign.currentAmount.toLocaleString()}</span>
            <span>Goal: ₹{campaign.goal.toLocaleString()}</span>
          </div>
        </div>
        <p className="text-sm text-white flex-grow mb-4">
          {campaign.description.substring(0, 100)}...
        </p>

        {campaign.qrCodeUrl && (
          <div className="flex flex-col items-center my-4">
            <Image
              src={campaign.qrCodeUrl}
              alt="QR Code for donation"
              width={100}
              height={100}
            />
            <p className="text-xs text-white/70 mt-2">Scan to donate instantly</p>
          </div>
        )}
        
        <div className="flex items-center gap-2 mt-auto">
          <Dialog open={isDonationDialogOpen} onOpenChange={setIsDonationDialogOpen}>
            <DialogTrigger asChild>
              <Button className="w-full glass-button" style={{ color: '#f5f5e0' }}>
                Donate Now
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md glass-card border-white/20 text-white">
              <DialogHeader>
                <DialogTitle>Donate to {campaign.title}</DialogTitle>
                <DialogDescription>
                  Your contribution will make a difference. Enter the amount you'd like to donate.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleDonateSubmit}>
                <div className="py-4">
                  <Label htmlFor="amount" className="text-left">Amount (₹)</Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="e.g., 500"
                    value={donationAmount}
                    onChange={(e) => setDonationAmount(e.target.value)}
                    className="bg-black/50 border-white/20 mt-2"
                    required
                  />
                </div>
                <DialogFooter>
                  <Button type="submit" className="w-full submit-button-glow">
                    Proceed to Donate
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
          <Button className="glass-button" size="icon">
            <Share2 className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
