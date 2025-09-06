'use client';
import type { Campaign, Donation } from '@/lib/types';
import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import Image from 'next/image';
import { Share2, ArrowRight } from 'lucide-react';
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
  const [isFlipped, setIsFlipped] = useState(false);
  const [donationAmount, setDonationAmount] = useState('');
  const [isDonationDialogOpen, setIsDonationDialogOpen] = useState(false);
  const router = useRouter();

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };
  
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
    <div className="relative w-full h-[450px] perspective-1000">
      <div
        className={`relative w-full h-full transform-style-3d transition-transform duration-700 ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* Front of the card */}
        <div className="absolute w-full h-full backface-hidden">
          <Card className="w-full h-full flex flex-col overflow-hidden bg-black campaign-card-border">
            <div className="relative h-48 w-full cursor-pointer" onClick={handleFlip}>
              <Image
                src={campaign.imageUrl}
                alt={campaign.title}
                fill
                style={{ objectFit: 'cover' }}
                data-ai-hint={campaign.imageHint}
              />
               <div className="absolute bottom-2 right-2 bg-black/50 p-1 rounded-full">
                  <ArrowRight className="h-4 w-4 text-white" />
                </div>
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
              <p className="text-sm text-white flex-grow">
                {campaign.description.substring(0, 100)}...
              </p>
               <Dialog open={isDonationDialogOpen} onOpenChange={setIsDonationDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="w-full mt-auto glass-button" style={{ color: '#f5f5e0' }}>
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
            </CardContent>
          </Card>
        </div>

        {/* Back of the card */}
        <div className="absolute w-full h-full backface-hidden rotate-y-180 cursor-pointer" onClick={handleFlip}>
          <Card className="w-full h-full flex flex-col overflow-hidden bg-black campaign-card-border">
            <CardContent className="p-4 flex flex-col flex-grow items-center">
              <h3 className="text-lg font-bold mb-2 text-white">{campaign.title}</h3>
              <p className="text-sm text-white flex-grow overflow-y-auto mb-4 p-2">
                {campaign.description}
              </p>
              {campaign.qrCodeUrl && (
                <div className="flex flex-col items-center mb-4">
                  <Image
                    src={campaign.qrCodeUrl}
                    alt="QR Code for donation"
                    width={150}
                    height={150}
                  />
                  <p className="text-sm text-white mt-2">Scan to donate instantly</p>
                </div>
              )}
              <Button className="w-full mt-auto glass-button">
                <Share2 className="mr-2 h-4 w-4" />
                Share Campaign
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
