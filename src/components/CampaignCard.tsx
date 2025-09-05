'use client';
import type { Campaign } from '@/lib/types';
import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import Image from 'next/image';
import { Share2 } from 'lucide-react';

export function CampaignCard({ campaign }: { campaign: Campaign }) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const progress = (campaign.currentAmount / campaign.goal) * 100;

  return (
    <div
      className="relative w-full h-[450px] perspective-1000"
      onClick={handleFlip}
    >
      <div
        className={`relative w-full h-full transform-style-3d transition-transform duration-700 ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* Front of the card */}
        <div className="absolute w-full h-full backface-hidden">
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
              <p className="text-sm text-white flex-grow">
                {campaign.description.substring(0, 100)}...
              </p>
              <Button className="w-full mt-auto glass-button" style={{ color: '#f5f5e0' }}>
                Donate Now
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Back of the card */}
        <div className="absolute w-full h-full backface-hidden rotate-y-180">
          <Card className="w-full h-full flex flex-col overflow-hidden bg-black campaign-card-border">
            <CardContent className="p-4 flex flex-col flex-grow items-center">
              <h3 className="text-lg font-bold mb-2 text-white">{campaign.title}</h3>
              <p className="text-sm text-white flex-grow overflow-y-auto mb-4">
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
                  <p className="text-sm text-white mt-2">Scan and donate for cause</p>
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
