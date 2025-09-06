'use client';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { CampaignCard } from '@/components/CampaignCard';
import { campaigns as defaultCampaigns } from '@/lib/data';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Home, User } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Campaign } from '@/lib/types';

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>(defaultCampaigns);

  useEffect(() => {
    const storedCampaigns = localStorage.getItem('campaigns');
    if (storedCampaigns) {
      setCampaigns(JSON.parse(storedCampaigns));
    }
  }, []);

  return (
    <div className="min-h-screen w-full gradient-bg flex flex-col items-center justify-center p-4 overflow-hidden relative">
      <div className="absolute top-8 left-8 flex gap-2">
        <Link href="/" passHref>
          <Button
            variant="ghost"
            size="icon"
            className="glass-button"
            style={{ color: '#f5f5e0' }}
          >
            <Home className="h-6 w-6" />
          </Button>
        </Link>
        <Link href="/profile" passHref>
          <Button
            variant="ghost"
            size="icon"
            className="glass-button"
            style={{ color: '#f5f5e0' }}
          >
            <User className="h-6 w-6" />
          </Button>
        </Link>
      </div>
      <h1 className="text-4xl font-bold text-center mb-2" style={{ color: '#f5f5e0' }}>
        Support a Cause
      </h1>
      <p className="text-sm text-center mb-8" style={{ color: '#f5f5e0' }}>
        Project by Mohammad Kaif
      </p>
      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
        className="w-full max-w-sm md:max-w-4xl"
      >
        <CarouselContent className="-ml-1">
          {campaigns.map((campaign, index) => (
            <CarouselItem key={campaign.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
              <div className="p-1">
                <CampaignCard campaign={campaign} />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden md:flex" />
        <CarouselNext className="hidden md:flex" />
      </Carousel>
    </div>
  );
}
